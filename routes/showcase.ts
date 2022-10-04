import * as bg from "@bgord/node";
import express from "express";

import * as VO from "../value-objects";
import * as Repos from "../repositories";
import * as Services from "../services";
import { Env } from "../env";

export async function Showcase(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  const photos = await Repos.PhotoRepository.showcase();

  const og = bg.OpenGraph.generator.toString({
    title: new bg.OpenGraph.title("SHOWCASE by Bartosz Gordon"),
    description: new bg.OpenGraph.description(
      "A collection of photos and music, created and curated by me."
    ),
    url: new bg.OpenGraph.url(`${Env.BASE_URL}/showcase`),
    type: new bg.OpenGraph.type("website"),
    image: await Services.OpenGraphImage.generate(
      bg.Schema.Path.parse("static/og-image.png")
    ),
  });

  const vars = {
    photos,
    PHOTO_SHOWCASE_WIDTH: VO.PHOTO_SHOWCASE_WIDTH,
    isAuthenticated: request.isAuthenticated(),
    og,
  };

  return response.render("showcase", vars);
}
