import express from "express";
import * as bg from "@bgord/node";

import * as Routes from "./routes";

import * as Publishing from "./modules/publishing";
import * as Showcase from "./modules/showcase";

import * as infra from "./infra";

const app = express();

bg.addExpressEssentials(app);
bg.Handlebars.applyTo(app);
bg.I18n.applyTo(app);
bg.HttpLogger.applyTo(app, infra.logger);
infra.Session.applyTo(app);
infra.AuthShield.applyTo(app);

// Showcase ====================
app.get("/", (_request, response) => response.redirect("/showcase"));
app.get("/showcase", bg.Route(Showcase.Routes.ShowcasePage));
// Showcase ====================

// Auth ========================
app.get("/login", bg.CsrfShield.attach, bg.Route(Routes.Login));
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
  bg.Route(Showcase.Routes.Audio)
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

app.delete(
  "/photo/:id",
  infra.AuthShield.verify,
  bg.Route(Publishing.Routes.ResourceDelete)
);

app.patch(
  "/photo/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.PhotoEdit)
);

app.get(
  "/photo/:id/download",
  infra.AuthShield.verify,
  bg.Route(Showcase.Routes.PhotoDownload)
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
app.delete(
  "/resource/:id",
  infra.AuthShield.verify,
  bg.Route(Publishing.Routes.ResourceDelete)
);
// =============================

// Healthcheck =================
app.get(
  "/healthcheck",
  bg.RateLimitShield.build({ limitMs: bg.Time.Minutes(1).toMs() }),
  bg.Timeout.build({ timeoutMs: bg.Time.Seconds(5).toMs() }),
  infra.BasicAuthShield.verify,
  bg.Healthcheck.build(infra.healthcheck)
);
// =============================

app.get("*", (_, response) => response.redirect("/"));
app.use(Routes.ErrorHandler.handle);

(async function main() {
  await bg.GracefulStartup.check({
    port: infra.Env.PORT,
    callback: () => {
      infra.logger.error({
        message: "Busy port",
        operation: "server_startup_error",
        metadata: { port: infra.Env.PORT },
      });

      process.exit(1);
    },
  });

  await bg.Prerequisites.check(infra.prerequisites);

  const server = app.listen(infra.Env.PORT, async () => {
    infra.logger.info({
      message: "Server has started",
      operation: "server_startup",
      metadata: { port: infra.Env.PORT },
    });

    await bg.Sitemap.save({
      BASE_URL: infra.Env.BASE_URL,
      entries: await Showcase.Repos.SitemapRepository.getEntries(),
    });
  });

  bg.GracefulShutdown.applyTo(server);
})();
