import * as bg from "@bgord/node";
import express from "express";

import * as Publishing from "./modules/publishing";

import * as Showcase from "./modules/showcase";
import * as History from "./modules/history";
import * as Newsletter from "./modules/newsletter";

import * as App from "./app";
import * as infra from "./infra";

const app = express();

bg.addExpressEssentials(app);
bg.Handlebars.applyTo(app);
bg.I18n.applyTo(app, { supportedLanguages: infra.SupportedLanguages });
infra.AuthShield.applyTo(app);
bg.HttpLogger.applyTo(app, infra.logger);

// Showcase ====================
app.get("/", bg.Redirector.build("/showcase"));
app.get("/showcase", Showcase.Routes.ShowcasePage);
// =============================

// Auth ========================
app.get("/login", App.Routes.Login);
app.post(
  "/login",
  infra.AuthShield.reverse,
  infra.AuthShield.attach,
  bg.Redirector.build("/photos"),
);
app.get("/logout", infra.AuthShield.detach, bg.Redirector.build("/showcase"));
// =============================

// Audios ======================
app.get(
  "/audios",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  Showcase.Routes.Audios,
);
app.post(
  "/audio/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle(Showcase.Services.AudioFile.config),
  Showcase.Routes.AudioUpload,
);
app.patch(
  "/audio/:id/edit",
  infra.AuthShield.verify,
  Showcase.Routes.AudioEdit,
);
app.get("/audio/list", infra.AuthShield.verify, Showcase.Routes.AudioList);
// =============================

// Videos ======================
app.get(
  "/videos",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  Showcase.Routes.Videos,
);
app.post(
  "/video/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle(Showcase.Services.VideoFile.config),
  Showcase.Routes.VideoUpload,
);
app.patch(
  "/video/:id/edit",
  infra.AuthShield.verify,
  Showcase.Routes.VideoEdit,
);
app.get("/video/list", infra.AuthShield.verify, Showcase.Routes.VideoList);
// =============================

// Photos ======================
app.get(
  "/photos",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  Showcase.Routes.Photos,
);
app.post(
  "/photo/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle(Showcase.Services.PhotoFile.config),
  Showcase.Routes.PhotoUpload,
);
app.get("/photo/list", infra.AuthShield.verify, Showcase.Routes.PhotoList);
app.patch(
  "/photo/:id/edit",
  infra.AuthShield.verify,
  Showcase.Routes.PhotoEdit,
);
// =============================

// Resources ===================
app.post(
  "/resource/:id/publish",
  infra.AuthShield.verify,
  Publishing.Routes.ResourcePublish,
);
app.post(
  "/resource/:id/unpublish",
  infra.AuthShield.verify,
  Publishing.Routes.ResourceUnpublish,
);
app.post("/resource/:id/schedule", Publishing.Routes.ResourceSchedule);
app.post("/resource/:id/cancel", Publishing.Routes.ResourceCancel);
app.delete(
  "/resource/:id",
  infra.AuthShield.verify,
  Publishing.Routes.ResourceDelete,
);
// =============================

// History =====================
app.get(
  "/history/:correlationId/list",
  infra.AuthShield.verify,
  History.Routes.HistoryList,
);
// =============================

// Newsletter ==================
app.post(
  "/newsletter-signup/request",
  infra.hCaptchaShield.verify,
  Newsletter.Routes.NewsletterSignupRequest,
);
app.get(
  "/newsletter-signup/:id/confirm/:requestToken",
  infra.AuthShield.verify,
  Newsletter.Routes.NewsletterSignupConfirm,
);
app.get(
  "/newsletter-signup/list",
  infra.AuthShield.verify,
  Newsletter.Routes.NewsletterSignupList,
);
app.get("/newsletter", infra.AuthShield.verify, Newsletter.Routes.Newsletter);
app.get(
  "/newsletter-signup/:id/unsubscribe/:requestToken",
  infra.AuthShield.verify,
  Newsletter.Routes.NewsletterUnsubscribePage,
);
app.post(
  "/newsletter-signup/:id/unsubscribe/:requestToken",
  infra.AuthShield.verify,
  Newsletter.Routes.NewsletterUnsubscribe,
);
app.post(
  "/newsletter-signup/:id/confirmation-email/resend",
  infra.AuthShield.verify,
  Newsletter.Routes.NewsletterConfirmationEmailResend,
);
// =============================

// Healthcheck =================
app.get(
  "/healthcheck",
  bg.RateLimitShield.build(bg.Time.Seconds(15)),
  bg.Timeout.build(bg.Time.Seconds(15)),
  infra.BasicAuthShield.verify,
  bg.Healthcheck.build(infra.healthcheck),
);
// =============================

app.get(".*catchall", bg.Redirector.build("/"));
app.use(App.Routes.ErrorHandler.handle);

(async function main() {
  await bg.Sitemap.save({
    BASE_URL: infra.Env.BASE_URL,
    entries: await App.Repos.SitemapRepository.getEntries(),
  });
  await bg.Prerequisites.check(infra.prerequisites);
  await App.Services.AdminUserCreator.create();

  const server = app.listen(infra.Env.PORT, async () => {
    infra.logger.info({
      message: "Server has started",
      operation: "server_startup",
      metadata: {
        port: infra.Env.PORT,
        startupTimeMs: app.locals.startup.stop().durationMs,
      },
    });
  });

  bg.GracefulShutdown.applyTo(server, () => bg.Jobs.stopAll(infra.jobs));
})();
