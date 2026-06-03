import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("NewsletterSignUp", async () => {
  const di = await bootstrap();

  test("build new aggregate", () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [],
      di.Adapters.System,
    );

    expect(newsletterSignup.pullEvents()).toEqual([]);
  });

  test("request", async () => {
    using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

    await bg.CorrelationStorage.run(mocks.correlationId, () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.request(
        mocks.newsletterSignUpId,
        mocks.newsletterSignUpEmail,
        mocks.T0.ms,
        mocks.newsletterSignUpRequestToken,
        di.Adapters.System,
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpRequestedEvent]);
    });
  });

  test("confirm", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.confirm(mocks.newsletterSignUpRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpConfirmedEvent]);
  });

  test("confirm - NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("confirm - NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("confirm - NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
    );
  });

  test("confirm - NewsletterSignupRequestTokenIsActive", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedInactiveEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.confirm(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpRequestTokenIsActive.error,
    );
  });

  test("unsubscribe", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpUnsubscribedEvent]);
  });

  test("unsubscribe - NewsletterSignupIsActive - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsActive.error,
    );
  });

  test("unsubscribe - NewsletterSignupIsActive - unconfirmed", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsActive.error,
    );
  });

  test("unsubscribe - NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedInactiveEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.unsubscribe(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
    );
  });

  test("resend", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.resend(mocks.newsletterSignUpRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpConfirmationResentEvent]);
  });

  test("resend - at the limit", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [
        mocks.GenericNewsletterSignUpRequestedEvent,
        ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 2),
      ],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () =>
      newsletterSignup.resend(mocks.newsletterSignUpRequestToken),
    );

    expect(newsletterSignup.pullEvents()).toEqual([
      mocks.GenericNewsletterSignUpConfirmationResentAtTheLimitEvent,
    ]);
  });

  test("NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("NewsletterSignupRequestTokenMatches", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
    );
  });

  test("NewsletterSignupConfirmationResendCap", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [
        mocks.GenericNewsletterSignUpRequestedEvent,
        ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 3),
      ],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
      Newsletter.Invariants.NewsletterSignUpConfirmationResendCap.error,
    );
  });

  test("expire", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedInactiveEvent],
      di.Adapters.System,
    );

    await bg.CorrelationStorage.run(mocks.correlationId, () => newsletterSignup.expire());

    expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpExpiredEvent]);
    expect(newsletterSignup["status"]).toEqual(Newsletter.VO.NewsletterSignUpStatusEnum.draft);
  });

  test("expire - NewsletterSignupIsUnconfirmed - draft", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("expire - NewsletterSignupIsUnconfirmed - active", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
    );
  });

  test("expire - NewsletterSignupRequestTokenIsExpired", async () => {
    const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
      mocks.newsletterSignUpId,
      [mocks.GenericNewsletterSignUpRequestedEvent],
      di.Adapters.System,
    );

    expect(() => newsletterSignup.expire()).toThrow(
      Newsletter.Invariants.NewsletterSignUpRequestTokenIsExpired.error,
    );
  });
});
