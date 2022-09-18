import * as bg from "@bgord/node";
import { z } from "zod";

const EnvironmentSchema = z.object({ PORT: bg.Schema.Port });
type EnvironmentSchemaType = z.infer<typeof EnvironmentSchema>;

export const Env = new bg.EnvironmentValidator<EnvironmentSchemaType>({
  type: process.env.NODE_ENV,
  schema: EnvironmentSchema,
}).load();
