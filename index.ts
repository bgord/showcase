import express from "express";
import * as bg from "@bgord/node";

import * as Events from "./events";
import * as VO from "./value-objects";
import * as Routes from "./routes";
import * as Prerequisites from "./prerequisites";
import { db } from "./db";
import { Env } from "./env";
import { ErrorHandler } from "./error-handler";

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

app.get(
  "/healthcheck",
  bg.Healthcheck.verify([
    new bg.HealthcheckAutoresponder(),
    new bg.HealthcheckPrerequisite(Prerequisites.ImageMagickPrerequisite),
    new bg.HealthcheckPrisma(db),
  ])
);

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
  bg.Cache.handle(bg.CacheStrategy.never),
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
  bg.Cache.handle(bg.CacheStrategy.never),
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

app.get("*", (_, response) => response.redirect("/"));
app.use(ErrorHandler.handle);

const server = app.listen(Env.PORT, async () => {
  await bg.Prerequisites.check([Prerequisites.ImageMagickPrerequisite]);

  bg.Reporter.info(`Server running on port: ${Env.PORT}`);

  Events.emittery.emit(Events.SERVER_STARTED_EVENT);
});

bg.GracefulShutdown.applyTo(server);
