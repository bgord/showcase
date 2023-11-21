import { z } from "zod";

export const PhotoDate = z.string().trim().brand<"photo-date">();
