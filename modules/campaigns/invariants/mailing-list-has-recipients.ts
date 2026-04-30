import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";

class MailingListHasRecipientsError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, MailingListHasRecipientsError.prototype);
  }
}

type MailingListHasRecipientsConfigType = { recipients: tools.IntegerNonNegativeType };

class MailingListHasRecipientsFactory extends bg.Invariant<MailingListHasRecipientsConfigType> {
  passes(config: MailingListHasRecipientsConfigType) {
    return config.recipients > 0;
  }

  // Stryker disable next-line StringLiteral
  message = "mailing.list.has.recipients";
  error = MailingListHasRecipientsError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const MailingListHasRecipients = new MailingListHasRecipientsFactory();
