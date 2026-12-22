import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import { Hono } from "hono";
import { HTTP } from "+app";
import type * as infra from "+infra";
import { languages } from "+languages";
import * as Showcase from "+showcase";
import type { BootstrapType } from "+infra/bootstrap";
import { host, localhost } from "+infra/config";

export function createServer({ Env, Adapters, Tools }: BootstrapType) {
  const deps = { ...Adapters.System, ...Tools };

  const WeakETagExtractor = new bg.WeakETagExtractorHonoMiddleware({
    strategy: new bg.WeakETagExtractorHeaderStrategy(),
  });
  const CacheRepository = new bg.CacheRepositoryInMemoryAdapter({ type: "infinite" }, deps);
  const CacheResolver = new bg.CacheResolverReadThroughStrategy({ CacheRepository });

  const redactor = new bg.RedactorMask(bg.RedactorMask.DEFAULT_KEYS);

  const origin = [localhost, host];

  const server = new Hono<infra.Config>()
    .basePath("/api")
    .use(
      ...bg.SetupHono.essentials(
        {
          csrf: { origin },
          cors: { origin },
          httpLogger: {
            skip: [
              "/api/translations",
              "/api/auth/get-session",
              "/api/sitemap.xml",
              new URLPattern({ pathname: "/api/auth/reset-password/:token" }),
            ],
          },
          I18n: { languages, strategies: [new bg.LanguageDetectorCookieStrategy("language")] },
        },
        { ...Adapters.System, ...Tools, CacheResolver },
      ),
      WeakETagExtractor.handle(),
    )
    .use(Tools.ShieldSecurity.handle());

  // Sitemap
  server.get("/sitemap.xml", ...new bg.SitemapHonoHandler({ sitemap: Tools.Sitemap }).handle());

  // Probes =================
  server.get("/liveness", ...new bg.LivenessHonoHandler().handle());
  server.get(
    "/readiness",
    Tools.ShieldRateLimit.handle(),
    Tools.ShieldTimeout.handle(),
    ...new bg.ReadinessHonoHandler({ prerequisites: Tools.Prerequisites.readiness, redactor }).handle(),
  );
  server.get(
    "/healthcheck",
    Tools.ShieldBasicAuth.handle(),
    Tools.ShieldRateLimit.handle(),
    Tools.ShieldTimeout.handle(),
    ...new bg.HealthcheckHonoHandler(
      {
        Env: Env.type,
        prerequisites: [...Tools.Prerequisites.healthcheck, ...Tools.Prerequisites.runtime],
        redactor,
      },
      {
        ...Adapters.System,
        ...Tools,
        LoggerStatsProvider: Adapters.System.Logger,
        RuntimeStatsProvider: new bg.RuntimeStatsProviderSystemAdapter(Adapters.System),
        JobQueueStatsProvider: Tools.JobQueueStatsProvider,
      },
    ).handle(),
  );
  // =============================

  // SSE =========================
  server.get(
    "/sse/newsletter",
    Tools.Auth.ShieldAuth.attach,
    Tools.Auth.ShieldAuth.verify,
    ...new bg.SseHonoHandler(
      { keepalive: tools.Duration.Seconds(5) },
      {
        resolver: new bg.SubjectRequestResolver(
          [new bg.SubjectSegmentFixedStrategy("newsletter_sign_ups")],
          deps,
        ),
        registry: Tools.SseRegistry,
        HashContent: Tools.HashContent,
      },
    ).handle(),
  );
  // =============================

  // Newsletter ==================
  const newsletter = new Hono<infra.Config>();

  newsletter.post(
    "/request",
    new bg.ShieldFeatureFlagHonoStrategy({
      flag: tools.FeatureFlag.from(Env.NEWSLETTER_SIGN_UP_ENABLED),
    }).handle(),
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Newsletter.NewsletterSignUpRequest(deps)),
  );
  newsletter.get(
    "/:newsletterSignUpId/confirm/:requestToken/:revision",
    new bg.WeakETagExtractorHonoMiddleware({
      strategy: new bg.WeakETagExtractorParamStrategy("revision"),
    }).handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Newsletter.NewsletterSignUpConfirm(deps)),
  );
  newsletter.get(
    "/:newsletterSignUpId/unsubscribe/:requestToken/:revision",
    new bg.WeakETagExtractorHonoMiddleware({
      strategy: new bg.WeakETagExtractorParamStrategy("revision"),
    }).handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Newsletter.NewsletterSignUpUnsubscribeGet(deps)),
  );
  newsletter.post(
    "/:newsletterSignUpId/unsubscribe/:requestToken",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Newsletter.NewsletterSignUpUnsubscribePost(deps)),
  );
  newsletter.post(
    "/:newsletterSignUpId/confirmation-resend/:requestToken",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Newsletter.NewsletterSignUpConfirmationResend(deps)),
  );
  newsletter.get(
    "/list",
    Tools.Auth.ShieldAuth.attach,
    Tools.Auth.ShieldAuth.verify,
    bg.EndpointHonoAdapter.adapt(
      HTTP.Newsletter.NewsletterSignUpList({
        ...deps,
        ListNewsletterSignUpsQuery: Adapters.Newsletter.ListNewsletterSignUpsQuery,
      }),
    ),
  );

  server.route("/newsletter", newsletter);
  // =============================

  const campaigns = new Hono<infra.Config>();
  campaigns.use("*", Tools.Auth.ShieldAuth.attach, Tools.Auth.ShieldAuth.verify);

  campaigns.get(
    "/list",
    bg.EndpointHonoAdapter.adapt(
      HTTP.Campaigns.CampaignList({ CampaignListQuery: Adapters.Campaigns.CampaignListQuery }),
    ),
  );

  server.route("/campaigns", campaigns);

  // Publishing ==================
  const publishing = new Hono<infra.Config>();

  publishing.use("*", Tools.Auth.ShieldAuth.attach, Tools.Auth.ShieldAuth.verify);
  publishing.post(
    "/:resourceId/publish",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.ResourcePublish(deps)),
  );
  publishing.post(
    "/:resourceId/unpublish",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.ResourceUnpublish(deps)),
  );
  publishing.delete(
    "/:resourceId",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.ResourceDelete(deps)),
  );
  publishing.post(
    "/:resourceId/publication/schedule",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.ResourcePublicationSchedule(deps)),
  );
  publishing.post(
    "/:resourceId/publication/cancel",
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.ResourcePublicationCancel(deps)),
  );

  server.route("/publishing", publishing);

  // Showcase ====================
  const showcase = new Hono<infra.Config>();

  showcase.use("*", Tools.Auth.ShieldAuth.attach, Tools.Auth.ShieldAuth.verify);
  showcase.post(
    "/photo/upload",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    new bg.FileUploaderHonoMiddleware(
      {
        field: "file",
        MimeRegistry: Showcase.VO.PhotoMimeRegistry,
        maxSize: Showcase.VO.PhotoMaxSize,
      },
      { FileTypeDetector: new bg.FileTypeDetectorMagicBytesStrategy() },
    ).handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.PhotoUpload(deps)),
  );
  showcase.post(
    "/audio/upload",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    new bg.FileUploaderHonoMiddleware(
      {
        field: "file",
        MimeRegistry: Showcase.VO.AudioMimeRegistry,
        maxSize: Showcase.VO.AudioMaxSize,
      },
      { FileTypeDetector: new bg.FileTypeDetectorMagicBytesStrategy() },
    ).handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.AudioUpload(deps)),
  );
  showcase.post(
    "/video/upload",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    new bg.FileUploaderHonoMiddleware(
      {
        field: "file",
        MimeRegistry: Showcase.VO.VideoMimeRegistry,
        maxSize: Showcase.VO.VideoMaxSize,
      },
      { FileTypeDetector: new bg.FileTypeDetectorMagicBytesStrategy() },
    ).handle(),
    bg.EndpointHonoAdapter.adapt(HTTP.Showcase.VideoUpload(deps)),
  );
  showcase.get(
    "/photo/list",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(
      HTTP.Showcase.ListPhotos({ ListPhotosQuery: Adapters.Showcase.ListPhotosQuery }),
    ),
  );
  showcase.get(
    "/audio/list",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(
      HTTP.Showcase.ListAudios({ ListAudiosQuery: Adapters.Showcase.ListAudiosQuery }),
    ),
  );
  showcase.get(
    "/video/list",
    Tools.ShieldCaptcha.handle(),
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(
      HTTP.Showcase.ListVideos({ ListVideosQuery: Adapters.Showcase.ListVideosQuery }),
    ),
  );

  server.route("/showcase", showcase);

  server.get(
    "/publications",
    bg.EndpointHonoAdapter.adapt(
      HTTP.Showcase.Publications({ ListShowcaseQuery: Adapters.Showcase.ListShowcaseQuery }),
    ),
  );
  server.get(
    "/ingest",
    Tools.Auth.ShieldAuth.attach,
    Tools.ShieldRateLimit.handle(),
    bg.EndpointHonoAdapter.adapt(
      HTTP.Showcase.ResourceGet({
        ...deps,
        ResourceAccessPolicy: new Showcase.Services.ResourceAccessPolicy({
          GetResourceQuery: Adapters.Showcase.GetResourceQuery,
        }),
      }),
    ),
  );
  // =============================

  //Translations =================
  server.get(
    "/translations",
    // Tools.CacheResponse.handle(),
    ...new bg.TranslationsHonoHandler(languages, Tools).handle(),
  );
  // =============================

  //Preferences =================
  server.post(
    "/preferences/user-language/update",
    Tools.ShieldCaptcha.handle(),
    Tools.Auth.ShieldAuth.attach,
    Tools.Auth.ShieldAuth.verify,
    bg.EndpointHonoAdapter.adapt(bg.Preferences.HTTP.UpdateUserLanguage(deps)),
  );
  // =============================

  // History =====================
  server.get(
    "/history/:subject/list",
    Tools.Auth.ShieldAuth.attach,
    Tools.Auth.ShieldAuth.verify,
    bg.EndpointHonoAdapter.adapt(
      HTTP.History.HistoryList({ ...Adapters.System, HistoryReader: Adapters.History.HistoryReader }),
    ),
  );
  // =============================

  // Auth ========================
  server.on(["POST", "GET"], "/auth/*", async (c) => {
    const response = await Tools.Auth.config.handler(c.req.raw);

    if (
      c.req.method === "POST" &&
      c.req.path === "/api/auth/sign-out" &&
      [200, 302].includes(response.status)
    ) {
      return c.redirect("/public/login.html");
    }

    return response;
  });
  // =============================

  server.onError(HTTP.ErrorHandler.handle(Adapters.System));

  return server;
}
