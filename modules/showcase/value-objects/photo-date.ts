import { z } from "zod";

export const PhotoDate = z.string().brand<"photo-date">();
