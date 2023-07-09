import express from "express";
import * as bg from "@bgord/node";

import * as Events from "./events";
import * as VO from "./value-objects";
import * as Routes from "./routes";
import { Env } from "./env";
import { ErrorHandler } from "./error-handler";

import * as infra from "./infra";

const app = express();

bg.addExpressEssentials(app);
bg.Handlebars.applyTo(app);
bg.I18n.applyTo(app, {
  translationsPath: bg.Schema.Path.parse("translations"),
});

new bg.Session({
  secret: Env.COOKIE_SECRET,
  store: bg.SessionFileStore.build({ ttl: bg.Time.Days(3).toSeconds() }),
}).applyTo(app);

const AuthShield = new bg.EnvUserAuthShield({
  ADMIN_USERNAME: Env.ADMIN_USERNAME,
  ADMIN_PASSWORD: Env.ADMIN_PASSWORD,
});
AuthShield.applyTo(app);

app.get("/", (_request, response) => response.redirect("/showcase"));
app.get("/showcase", bg.Route(Routes.Showcase));

app.get("/login", bg.CsrfShield.attach, bg.Route(Routes.Login));
app.post(
  "/login",
  bg.CsrfShield.verify,
  AuthShield.attach,
  (_request, response) => response.redirect("/photos")
);
app.get("/logout", AuthShield.detach, (_request, response) =>
  response.redirect("/showcase")
);

app.get(
  "/audios",
  AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Routes.Audio)
);
app.post(
  "/audio/upload",
  AuthShield.verify,
  ...bg.FileUploader.handle({
    autoClean: false,
    maxFilesSize: VO.AUDIO_MAX_SIZE_IN_BYTES,
    uploadDir: "static",
    mimeTypes: VO.AudioMimeTypes.value,
  }),
  bg.Route(Routes.AudioUpload)
);
app.post(
  "/audio/:id/publish",
  AuthShield.verify,
  bg.Route(Routes.AudioPublish)
);
app.post(
  "/audio/:id/unpublish",
  AuthShield.verify,
  bg.Route(Routes.AudioUnpublish)
);
app.delete("/audio/:id", AuthShield.verify, bg.Route(Routes.AudioDelete));
app.patch("/audio/:id/edit", AuthShield.verify, bg.Route(Routes.AudioEdit));
app.get("/audio/list", AuthShield.verify, bg.Route(Routes.AudioList));

app.get(
  "/photos",
  AuthShield.verify,
  bg.CacheStaticFiles.handle(bg.CacheStaticFilesStrategy.never),
  bg.Route(Routes.Photos)
);
app.post(
  "/photo/upload",
  AuthShield.verify,
  ...bg.FileUploader.handle({
    autoClean: false,
    maxFilesSize: VO.PHOTO_MAX_SIZE_IN_BYTES,
    uploadDir: "static",
    mimeTypes: VO.PhotoMimeTypes.value,
  }),
  bg.Route(Routes.PhotoUpload)
);
app.get("/photo/list", AuthShield.verify, bg.Route(Routes.PhotoList));

app.post(
  "/photo/:id/publish",
  AuthShield.verify,
  bg.Route(Routes.PhotoPublish)
);

app.post(
  "/photo/:id/unpublish",
  AuthShield.verify,
  bg.Route(Routes.PhotoUnpublish)
);

app.delete("/photo/:id", AuthShield.verify, bg.Route(Routes.PhotoDelete));

app.patch("/photo/:id/edit", AuthShield.verify, bg.Route(Routes.PhotoEdit));

app.get(
  "/photo/:id/download",
  AuthShield.verify,
  bg.Route(Routes.PhotoDownload)
);

// healthcheck =================
app.get(
  "/healthcheck",
  bg.RateLimitShield.build({ limitMs: bg.Time.Minutes(1).toMs() }),
  bg.Timeout.build({ timeoutMs: bg.Time.Seconds(5).toMs() }),
  infra.BasicAuthShield.verify,
  bg.Healthcheck.build(infra.healthcheck)
);
// =============================

app.get("*", (_, response) => response.redirect("/"));
app.use(ErrorHandler.handle);

(async function main() {
  await bg.GracefulStartup.check({
    port: Env.PORT,
    callback: () => process.exit(1),
  });

  await bg.Prerequisites.check(infra.prerequisites);

  const server = app.listen(Env.PORT, async () =>
    Events.emittery.emit(Events.SERVER_STARTED_EVENT)
  );

  bg.GracefulShutdown.applyTo(server);
})();
