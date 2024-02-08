import express from "express";
import render from "preact-render-to-string";
import * as bg from "@bgord/node";

import * as Showcase from "../";

import { App, InitialDataType } from "../../../frontend/app";

import * as infra from "../../../infra";

export async function Audios(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const translations = await bg.I18n.getTranslations(
    request.language,
    request.translationsPath
  );

  const state: InitialDataType = {
    ...(await bg.BuildInfoRepository.extract()),
    ENV: infra.Env.type,
    language: request.language,
    email: response.locals.user?.email as bg.Schema.EmailType,
    translations,
    url: request.url,
    photos: await Showcase.Repos.PhotoRepository.list(
      Showcase.Repos.ResourceFilter.parse(request.query)
    ),
    audios: await Showcase.Repos.AudioRepository.list(
      Showcase.Repos.ResourceFilter.parse(request.query)
    ),
    videos: await Showcase.Repos.VideoRepository.list(
      Showcase.Repos.ResourceFilter.parse(request.query)
    ),
    newsletterSignups: [],
  };

  const frontend = render(App(state));
  const html = infra.Html.process({
    frontend,
    state,
    language: request.language,
  });

  return response.send(html);
}
