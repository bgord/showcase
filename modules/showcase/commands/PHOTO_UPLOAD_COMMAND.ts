import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import { Location } from "../value-objects/location";
import { ResourceId } from "../value-objects/resource-id";
import { Title } from "../value-objects/title";

// Stryker disable next-line StringLiteral
export const PHOTO_UPLOAD_COMMAND = "PHOTO_UPLOAD_COMMAND";

export const PhotoUploadCommand = v.object({
  ...bg.CommandEnvelopeSchema,
  name: v.literal(PHOTO_UPLOAD_COMMAND),
  payload: v.object({
    id: ResourceId,
    absoluteFilePath: v.pipe(v.string(), v.minLength(1)),
    title: Title,
    location: Location,
    date: tools.DayIsoId,
  }),
});

export type PhotoUploadCommandType = v.InferOutput<typeof PhotoUploadCommand>;
