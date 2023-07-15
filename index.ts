import express from "express";
import * as bg from "@bgord/node";

import * as Events from "./events";
import * as VO from "./value-objects";
import * as Routes from "./routes";

import * as Publishing from "./modules/publishing";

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
app.get("/showcase", bg.Route(Routes.Showcase));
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
  bg.Route(Routes.Audio)
);

app.post(
  "/audio/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle({
    autoClean: false,
    maxFilesSize: VO.AUDIO_MAX_SIZE_IN_BYTES,
    uploadDir: "static",
    mimeTypes: VO.AudioMimeTypes.value,
  }),
  bg.Route(Routes.AudioUpload)
);

app.delete("/audio/:id", infra.AuthShield.verify, bg.Route(Routes.AudioDelete));

app.patch(
  "/audio/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Routes.AudioEdit)
);

app.get("/audio/list", infra.AuthShield.verify, bg.Route(Routes.AudioList));
// =============================

// Photos ======================
app.get(
  "/photos",
  infra.AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Routes.Photos)
);

app.post(
  "/photo/upload",
  infra.AuthShield.verify,
  ...bg.FileUploader.handle({
    autoClean: false,
    maxFilesSize: VO.PHOTO_MAX_SIZE_IN_BYTES,
    uploadDir: "static",
    mimeTypes: VO.PhotoMimeTypes.value,
  }),
  bg.Route(Routes.PhotoUpload)
);

app.get("/photo/list", infra.AuthShield.verify, bg.Route(Routes.PhotoList));

app.post(
  "/photo/:id/publish",
  infra.AuthShield.verify,
  bg.Route(Routes.PhotoPublish)
);

app.post(
  "/photo/:id/unpublish",
  infra.AuthShield.verify,
  bg.Route(Routes.PhotoUnpublish)
);

app.delete("/photo/:id", infra.AuthShield.verify, bg.Route(Routes.PhotoDelete));

app.patch(
  "/photo/:id/edit",
  infra.AuthShield.verify,
  bg.Route(Routes.PhotoEdit)
);

app.get(
  "/photo/:id/download",
  infra.AuthShield.verify,
  bg.Route(Routes.PhotoDownload)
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

    Events.emittery.emit(Events.SERVER_STARTED_EVENT);
  });

  bg.GracefulShutdown.applyTo(server);
})();
