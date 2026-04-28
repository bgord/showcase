import type * as tools from "@bgord/tools";

export interface GetEmailCount {
  execute(email: tools.EmailType): Promise<tools.IntegerNonNegativeType>;
}
