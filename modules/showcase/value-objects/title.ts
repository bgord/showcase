import * as v from "valibot";

export const TitleError = { Type: "title.type", Empty: "title.empty", TooLong: "title.too.long" };

export const Title = v.pipe(
  v.string(TitleError.Type),
  v.minLength(1, TitleError.Empty),
  v.maxLength(128, TitleError.TooLong),
  v.brand("Title"),
);

export type TitleType = v.InferOutput<typeof Title>;
