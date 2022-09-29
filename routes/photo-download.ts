import * as bg from "@bgord/node";
import express from "express";
import path from "path";
import fs from "fs/promises";

import * as VO from "../value-objects";
import * as Repos from "../repositories";

export async function PhotoDownload(
  request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) {
  try {
    const id = VO.PhotoId.parse(request.params.id);
    const photo = await Repos.PhotoRepository.getSingle(id);

    if (!photo || !photo.name) throw new bg.Errors.FileNotFoundError();

    const filePath = path.resolve("static", photo.name);
    await fs.access(filePath);

    return response.download(filePath);
  } catch (error) {
    throw new bg.Errors.FileNotFoundError();
  }
}
