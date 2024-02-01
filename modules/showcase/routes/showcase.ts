import * as bg from "@bgord/node";
import express from "express";

import * as Showcase from "../";

import * as infra from "../../../infra";

export async function ShowcasePage(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction,
) {
  const t = bg.I18n.useTranslations(
    await bg.I18n.getTranslations(request.language, request.translationsPath),
  );

  const showcase = await Showcase.Repos.ShowcaseRepository.get();

  const og = bg.OpenGraph.generator.toString({
    title: new bg.OpenGraph.title(t("og.showcase.title")),
    description: new bg.OpenGraph.description(t("og.showcase.description")),
    url: new bg.OpenGraph.url(`${infra.Env.BASE_URL}/showcase`),
    type: new bg.OpenGraph.type("website"),
    image: await bg.OpenGraph.image.generator.generate({
      path: bg.Schema.Path.parse("static/og-image.png"),
      BASE_URL: infra.Env.BASE_URL,
    }),
  });

  const vars = {
    showcase,
    SHOWCASE_PHOTO_WIDTH: Showcase.Services.PhotoFile.SHOWCASE_PHOTO_WIDTH,
    HCAPTCHA_SITE_KEY: infra.Env.HCAPTCHA_SITE_KEY,
    isAuthenticated: Boolean(response.locals.user),
    og,
  };

  return response.render("showcase", vars);
}
