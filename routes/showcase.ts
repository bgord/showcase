import * as bg from "@bgord/node";
import express from "express";

import * as VO from "../value-objects";
import * as Repos from "../repositories";
import * as Services from "../services";

import * as infra from "../infra";

export async function Showcase(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const t = bg.I18n.useTranslations(
    await bg.I18n.getTranslations(request.language, request.translationsPath)
  );

  const showcase = await Repos.ShowcaseRepository.get();

  const og = bg.OpenGraph.generator.toString({
    title: new bg.OpenGraph.title(t("og.showcase.title")),
    description: new bg.OpenGraph.description(t("og.showcase.description")),
    url: new bg.OpenGraph.url(`${infra.Env.BASE_URL}/showcase`),
    type: new bg.OpenGraph.type("website"),
    image: await Services.OpenGraphImage.generate(
      bg.Schema.Path.parse("static/og-image.png")
    ),
  });

  const vars = {
    showcase,
    PHOTO_SHOWCASE_WIDTH: VO.PHOTO_SHOWCASE_WIDTH,
    isAuthenticated: request.isAuthenticated(),
    og,
  };

  return response.render("showcase", vars);
}
