import * as bg from "@bgord/node";

export const ImageMagickPrerequisite = new bg.Prerequisite({
  label: "image-magick",
  binary: "convert",
  strategy: bg.PrerequisiteStrategyEnum.exists,
});
