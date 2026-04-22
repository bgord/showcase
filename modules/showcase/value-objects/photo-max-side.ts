import * as tools from "@bgord/tools";
import * as v from "valibot";

export const PhotoMaxSide = v.parse(tools.ImageWidth, 4000);
