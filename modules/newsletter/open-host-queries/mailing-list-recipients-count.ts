import type * as tools from "@bgord/tools";

export interface MailingListRecipientsCount {
  execute(): Promise<tools.IntegerNonNegativeType>;
}
