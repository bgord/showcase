import { describe, expect, spyOn, test } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import * as mocks from "./mocks";

describe("NewsletterSignUp", async () => {
  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  describe("NewsletterSignUp.build", () => {
    test("happy path", () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [],
        deps,
      );

      expect(newsletterSignup.pullEvents()).toEqual([]);
    });
  });

  describe("NewsletterSignUp.request", () => {
    test("happy path", async () => {
      using _ = spyOn(tools.Revision.prototype, "next").mockImplementation(() => mocks.revision);

      await bg.CorrelationStorage.run(mocks.correlationId, () => {
        const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.request(
          mocks.newsletterSignUpId,
          mocks.newsletterSignUpEmail,
          mocks.T0.ms,
          mocks.newsletterSignUpRequestToken,
          deps,
        );

        expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpRequestedEvent]);
      });
    });
  });

  describe("NewsletterSignUp.confirm", () => {
    test("happy path", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () =>
        newsletterSignup.confirm(mocks.newsletterSignUpRequestToken),
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpConfirmedEvent]);
    });

    test("NewsletterSignUpIsUnconfirmed - draft", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [],
        deps,
      );

      expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpIsUnconfirmed - active", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
        deps,
      );

      expect(() => newsletterSignup.confirm(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpRequestTokenMatches", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      expect(() => newsletterSignup.confirm(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
      );
    });

    test("NewsletterSignUpRequestTokenIsActive", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedInactiveEvent],
        deps,
      );

      expect(() => newsletterSignup.confirm(mocks.newsletterSignUpRequestToken)).toThrow(
        "newsletter.sign.up.request.token.is.active",
      );
    });
  });

  describe("NewsletterSignUp.unsubscribe", () => {
    test("happy path", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () =>
        newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken),
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpUnsubscribedEvent]);
    });

    test("NewsletterSignUpIsActive - draft", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [],
        deps,
      );

      expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsActive.error,
      );
    });

    test("NewsletterSignUpIsActive - unconfirmed", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      expect(() => newsletterSignup.unsubscribe(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsActive.error,
      );
    });

    test("NewsletterSignUpRequestTokenMatches", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedInactiveEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
        deps,
      );

      expect(() => newsletterSignup.unsubscribe(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
      );
    });
  });

  describe("NewsletterSignUp.resend", () => {
    test("happy path", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () =>
        newsletterSignup.resend(mocks.newsletterSignUpRequestToken),
      );

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpConfirmationResentEvent]);
    });

    test("happy path - at the limit", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [
          mocks.GenericNewsletterSignUpRequestedEvent,
          ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 2),
        ],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () =>
        newsletterSignup.resend(mocks.newsletterSignUpRequestToken),
      );

      expect(newsletterSignup.pullEvents()).toEqual([
        mocks.GenericNewsletterSignUpConfirmationResentAtTheLimitEvent,
      ]);
    });

    test("NewsletterSignUpIsUnconfirmed - draft", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [],
        deps,
      );

      expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpIsUnconfirmed - active", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
        deps,
      );

      expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpRequestTokenMatches", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      expect(() => newsletterSignup.resend(mocks.anotherNewsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpRequestTokenMatches.error,
      );
    });

    test("NewsletterSignUpConfirmationResendCap", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [
          mocks.GenericNewsletterSignUpRequestedEvent,
          ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 3),
        ],
        deps,
      );

      expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpConfirmationResendCap.error,
      );
    });

    test("NewsletterSignUpConfirmationResendCap - above cap", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [
          mocks.GenericNewsletterSignUpRequestedEvent,
          ...tools.repeat(mocks.GenericNewsletterSignUpConfirmationResentEvent, 4),
        ],
        deps,
      );

      expect(() => newsletterSignup.resend(mocks.newsletterSignUpRequestToken)).toThrow(
        Newsletter.Invariants.NewsletterSignUpConfirmationResendCap.error,
      );
    });
  });

  describe("NewsletterSignUp.expire", () => {
    test("happy path", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedInactiveEvent],
        deps,
      );

      await bg.CorrelationStorage.run(mocks.correlationId, () => newsletterSignup.expire());

      expect(newsletterSignup.pullEvents()).toEqual([mocks.GenericNewsletterSignUpExpiredEvent]);
      expect(newsletterSignup["status"]).toEqual(undefined);
    });

    test("NewsletterSignUpIsUnconfirmed - draft", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [],
        deps,
      );

      expect(() => newsletterSignup.expire()).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpIsUnconfirmed - active", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent, mocks.GenericNewsletterSignUpConfirmedEvent],
        deps,
      );

      expect(() => newsletterSignup.expire()).toThrow(
        Newsletter.Invariants.NewsletterSignUpIsUnconfirmed.error,
      );
    });

    test("NewsletterSignUpRequestTokenIsExpired", async () => {
      const newsletterSignup = Newsletter.Aggregates.NewsletterSignUp.build(
        mocks.newsletterSignUpId,
        [mocks.GenericNewsletterSignUpRequestedEvent],
        deps,
      );

      expect(() => newsletterSignup.expire()).toThrow("newsletter.sign.up.request.token.is.expired");
    });
  });
});
