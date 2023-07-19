import express from "express";
import render from "preact-render-to-string";
import * as bg from "@bgord/node";

import * as Repos from "../../../repositories";
import * as Showcase from "../";

import { App, InitialDataType } from "../../../frontend/app";

import * as infra from "../../../infra";

export async function Audio(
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
    language: request.language,
    translations,
    url: request.url,
    photos: await Repos.PhotoRepository.list(),
    audios: await Showcase.Repos.AudioRepository.list(),
  };

  const frontend = render(App(state));
  const html = infra.Html.process({
    frontend,
    state,
    language: request.language,
  });

  return response.send(html);
}
