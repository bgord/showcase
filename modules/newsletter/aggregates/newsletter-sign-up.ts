import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+newsletter/events";
import * as Invariants from "+newsletter/invariants";
import * as VO from "+newsletter/value-objects";

export type NewsletterSignUpEventType =
  | Events.NewsletterSignUpRequestedEventType
  | Events.NewsletterSignUpConfirmedEventType
  | Events.NewsletterSignUpExpiredEventType
  | Events.NewsletterSignUpUnsubscribedEventType
  | Events.NewsletterSignUpConfirmationResentEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class NewsletterSignUp {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<NewsletterSignUpEventType>({
    [Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT]: Events.NewsletterSignUpRequestedEvent,
    [Events.NEWSLETTER_SIGN_UP_CONFIRMED_EVENT]: Events.NewsletterSignUpConfirmedEvent,
    [Events.NEWSLETTER_SIGN_UP_EXPIRED_EVENT]: Events.NewsletterSignUpExpiredEvent,
    [Events.NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT]: Events.NewsletterSignUpUnsubscribedEvent,
    [Events.NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT]: Events.NewsletterSignUpConfirmationResentEvent,
  });
  // Stryker restore all

  static readonly CUTOFF = tools.Duration.Days(3);
  static readonly RESEND_CAP = tools.Int.nonNegative(3);

  readonly id: VO.NewsletterSignUpIdType;
  private status: VO.NewsletterSignUpStatusEnum = VO.NewsletterSignUpStatusEnum.draft;
  private email?: VO.NewsletterSignUpEmailType;
  private createdAt?: tools.TimestampValueType;
  private requestToken?: VO.NewsletterSignUpRequestTokenType;
  private resendCount: tools.IntegerNonNegativeType = tools.Int.nonNegative(0);

  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);

  private readonly pending: Array<NewsletterSignUpEventType> = [];

  private constructor(
    id: VO.NewsletterSignUpIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: VO.NewsletterSignUpIdType,
    events: ReadonlyArray<NewsletterSignUpEventType>,
    deps: Dependencies,
  ): NewsletterSignUp {
    const newsletterSignup = new NewsletterSignUp(id, deps);

    events.forEach((event) => newsletterSignup.apply(event));

    return newsletterSignup;
  }

  static request(
    newsletterSignupId: VO.NewsletterSignUpIdType,
    email: VO.NewsletterSignUpEmailType,
    createdAt: tools.TimestampValueType,
    requestToken: VO.NewsletterSignUpRequestTokenType,
    deps: Dependencies,
  ) {
    const newsletterSignup = new NewsletterSignUp(newsletterSignupId, deps);

    const NewsletterSignupRequestedEvent = bg.event(
      Events.NewsletterSignUpRequestedEvent,
      NewsletterSignUp.getStream(newsletterSignupId),
      { id: newsletterSignupId, email, createdAt, requestToken },
      deps,
    );

    newsletterSignup.record(NewsletterSignupRequestedEvent);

    return newsletterSignup;
  }

  confirm(requestToken: VO.NewsletterSignUpRequestTokenType) {
    Invariants.NewsletterSignUpIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });
    Invariants.NewsletterSignUpRequestTokenIsActive.enforce({
      now: this.deps.Clock.now(),
      createdAt: this.createdAt!,
    });

    const NewsletterSignupConfirmedEvent = bg.event(
      Events.NewsletterSignUpConfirmedEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupConfirmedEvent);
  }

  unsubscribe(requestToken: VO.NewsletterSignUpRequestTokenType) {
    Invariants.NewsletterSignUpIsActive.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });

    const NewsletterSignupUnsubscribedEvent = bg.event(
      Events.NewsletterSignUpUnsubscribedEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupUnsubscribedEvent);
  }

  resend(requestToken: VO.NewsletterSignUpRequestTokenType) {
    Invariants.NewsletterSignUpIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });
    Invariants.NewsletterSignUpConfirmationResendCap.enforce({ current: this.resendCount });

    const NewsletterSignupConfirmationResentEvent = bg.event(
      Events.NewsletterSignUpConfirmationResentEvent,
      NewsletterSignUp.getStream(this.id),
      {
        id: this.id,
        email: this.email!,
        requestToken: this.requestToken!,
        resend: tools.Int.nonNegative(this.resendCount + 1),
      },
      this.deps,
    );

    this.record(NewsletterSignupConfirmationResentEvent);
  }

  expire() {
    Invariants.NewsletterSignUpIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenIsExpired.enforce({
      now: this.deps.Clock.now(),
      createdAt: this.createdAt!,
    });

    const NewsletterSignupExpiredEvent = bg.event(
      Events.NewsletterSignUpExpiredEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupExpiredEvent);
  }

  pullEvents(): ReadonlyArray<NewsletterSignUpEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: NewsletterSignUpEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: NewsletterSignUpEventType): void {
    switch (event.name) {
      case Events.NEWSLETTER_SIGN_UP_REQUESTED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignUpStatusEnum.unconfirmed;
        this.email = event.payload.email;
        this.requestToken = event.payload.requestToken;
        this.createdAt = event.payload.createdAt;
        break;
      }

      case Events.NEWSLETTER_SIGN_UP_CONFIRMED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignUpStatusEnum.active;
        break;
      }

      case Events.NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT:
      case Events.NEWSLETTER_SIGN_UP_EXPIRED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignUpStatusEnum.draft;
        this.requestToken = undefined;
        this.createdAt = undefined;
        break;
      }

      case Events.NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.resendCount++;
        break;
      }
    }
  }

  static getStream(id: VO.NewsletterSignUpIdType) {
    return `newsletter_signup_${id}`;
  }
}
