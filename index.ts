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
bg.HttpLogger.applyTo(app, infra.logger);
infra.Session.applyTo(app);
infra.AuthShield.applyTo(app);

// Showcase ====================
app.get("/", (_request, response) => response.redirect("/showcase"));
app.get("/showcase", bg.Route(Showcase.Routes.ShowcasePage));
// =============================

// Auth ========================
app.get("/login", bg.CsrfShield.attach, bg.Route(App.Routes.Login));
app.post(
  "/login",
  bg.CsrfShield.verify,
  infra.AuthShield.attach,
  (_request, response) => response.redirect("/photos")
);
app.get("/logout", infra.AuthShield.detach, (_request, response) =>
  response.redirect("/showcase")
);
// =============================

// Audios ======================
app.get(
  "/audios",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Showcase.Routes.Audios)
);
app.post(
  "/audio/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle({
    maxFilesSize: Showcase.Services.AudioFile.MAX_SIZE_IN_BYTES,
    uploadDir: Showcase.Services.AudioFile.UPLOAD_DIRECTORY,
    mimeTypes: Showcase.Services.AudioFile.MimeTypes.value,
  }),
  bg.Route(Showcase.Routes.AudioUpload)
);
app.patch(
  "/audio/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.AudioEdit)
);
app.get(
  "/audio/list",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.AudioList)
);
// =============================

// Videos ======================
app.get(
  "/videos",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Showcase.Routes.Videos)
);
app.post(
  "/video/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle({
    maxFilesSize: Showcase.Services.VideoFile.MAX_SIZE_IN_BYTES,
    uploadDir: Showcase.Services.VideoFile.UPLOAD_DIRECTORY,
    mimeTypes: Showcase.Services.VideoFile.MimeTypes.value,
  }),
  bg.Route(Showcase.Routes.VideoUpload)
);
app.patch(
  "/video/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.VideoEdit)
);
app.get(
  "/video/list",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.VideoList)
);
// =============================

// Photos ======================
app.get(
  "/photos",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Showcase.Routes.Photos)
);
app.post(
  "/photo/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle({
    maxFilesSize: Showcase.Services.PhotoFile.MAX_SIZE_IN_BYTES,
    uploadDir: Showcase.Services.PhotoFile.UPLOAD_DIRECTORY,
    mimeTypes: Showcase.Services.PhotoFile.MimeTypes.value,
  }),
  bg.Route(Showcase.Routes.PhotoUpload)
);
app.get(
  "/photo/list",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.PhotoList)
);
app.patch(
  "/photo/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.PhotoEdit)
);
// =============================

// Resources ===================
app.post(
  "/resource/:id/publish",
  infra.AuthShield.verify,
  bg.Route(Publishing.Routes.ResourcePublish)
);
app.post(
  "/resource/:id/unpublish",
  infra.AuthShield.verify,
  bg.Route(Publishing.Routes.ResourceUnpublish)
);
app.post(
  "/resource/:id/schedule",
  bg.Route(Publishing.Routes.ResourceSchedule)
);
app.post("/resource/:id/cancel", bg.Route(Publishing.Routes.ResourceCancel));
app.delete(
  "/resource/:id",
  infra.AuthShield.verify,
  bg.Route(Publishing.Routes.ResourceDelete)
);
// =============================

// History =====================
app.get(
  "/history/:correlationId/list",
  infra.AuthShield.verify,
  bg.Route(History.Routes.HistoryList)
);
// =============================

// Newsletter ==================
app.post(
  "/newsletter-signup/request",
  infra.hCaptchaShield.verify,
  bg.Route(Newsletter.Routes.NewsletterSignupRequest)
);
app.get(
  "/newsletter-signup/:id/confirm/:requestToken",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.NewsletterSignupConfirm)
);
app.get(
  "/newsletter-signup/list",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.NewsletterSignupList)
);
app.get(
  "/newsletter",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.Newsletter)
);
app.get(
  "/newsletter-signup/:id/unsubscribe/:requestToken",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.NewsletterUnsubscribePage)
);
app.post(
  "/newsletter-signup/:id/unsubscribe/:requestToken",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.NewsletterUnsubscribe)
);
app.post(
  "/newsletter-signup/:id/confirmation-email/resend",
  infra.AuthShield.verify,
  bg.Route(Newsletter.Routes.NewsletterConfirmationEmailResend)
);
// =============================

// Healthcheck =================
app.get(
  "/healthcheck",
  bg.RateLimitShield.build({ limitMs: bg.Time.Minutes(1).ms }),
  bg.Timeout.build({ timeoutMs: bg.Time.Seconds(5).ms }),
  infra.BasicAuthShield.verify,
  bg.Healthcheck.build(infra.healthcheck)
);
// =============================

app.get("*", (_, response) => response.redirect("/"));
app.use(App.Routes.ErrorHandler.handle);

(async function main() {
  await bg.Sitemap.save({
    BASE_URL: infra.Env.BASE_URL,
    entries: await App.Repos.SitemapRepository.getEntries(),
  });
  await bg.Prerequisites.check(infra.prerequisites);

  const server = app.listen(infra.Env.PORT, async () => {
    infra.logger.info({
      message: "Server has started",
      operation: "server_startup",
      metadata: { port: infra.Env.PORT },
    });
  });

  bg.GracefulShutdown.applyTo(server, () => bg.Jobs.stopAll(infra.jobs));
})();
