import express from "express";
import render from "preact-render-to-string";
import * as bg from "@bgord/node";

import * as Repos from "../repositories";
import * as Services from "../services";

import { App, InitialDataType } from "../frontend/app";

export async function Photos(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const translations = await bg.Language.getTranslations(
    request.language,
    request.translationsPath
  );

  const state: InitialDataType = {
    ...Repos.BuildRepository.getAll(),
    language: request.language,
    translations,
    url: request.url,
    photos: await Repos.PhotoRepository.list(),
    audios: await Repos.AudioRepository.list(),
  };

  const frontend = render(App(state));
  const html = Services.Html.process({
    frontend,
    state,
    language: request.language,
  });

  return response.send(html);
}
