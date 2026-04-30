import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";

class NoCampaignRequestedTodayError extends Error {
  constructor() {
    super();
    Object.setPrototypeOf(this, NoCampaignRequestedTodayError.prototype);
  }
}

type NoCampaignRequestedTodayConfigType = { campaigns: tools.IntegerNonNegativeType };

class NoCampaignRequestedTodayFactory extends bg.Invariant<NoCampaignRequestedTodayConfigType> {
  passes(config: NoCampaignRequestedTodayConfigType) {
    return config.campaigns === 0;
  }

  // Stryker disable next-line StringLiteral
  message = "no.campaign.requested.today";
  error = NoCampaignRequestedTodayError;
  kind = bg.InvariantFailureKind.forbidden;
}

export const NoCampaignRequestedToday = new NoCampaignRequestedTodayFactory();
