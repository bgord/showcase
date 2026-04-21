import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Events from "+newsletter/events";
import * as Invariants from "+newsletter/invariants";
import * as VO from "+newsletter/value-objects";

export type NewsletterSignupEventType =
  | Events.NewsletterSignupRequestedEventType
  | Events.NewsletterSignupConfirmedEventType
  | Events.NewsletterSignupExpiredEventType
  | Events.NewsletterSignupUnsubscribedEventType
  | Events.NewsletterSignupConfirmationResentEventType;

type Dependencies = { IdProvider: bg.IdProviderPort; Clock: bg.ClockPort };

export class NewsletterSignup {
  // Stryker disable all
  static readonly registry = new bg.EventValidatorRegistryAdapter<NewsletterSignupEventType>({
    [Events.NEWSLETTER_SIGNUP_REQUESTED_EVENT]: Events.NewsletterSignupRequestedEvent,
    [Events.NEWSLETTER_SIGNUP_CONFIRMED_EVENT]: Events.NewsletterSignupConfirmedEvent,
    [Events.NEWSLETTER_SIGNUP_EXPIRED_EVENT]: Events.NewsletterSignupExpiredEvent,
    [Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT]: Events.NewsletterSignupUnsubscribedEvent,
    [Events.NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT]: Events.NewsletterSignupConfirmationResentEvent,
  });
  // Stryker restore all

  static readonly CUTOFF = tools.Duration.Days(3);
  static readonly RESEND_CAP = tools.Int.nonNegative(3);

  readonly id: VO.NewsletterSignupIdType;
  private status: VO.NewsletterSignupStatusEnum = VO.NewsletterSignupStatusEnum.draft;
  private email?: VO.NewsletterSignupEmailType;
  private createdAt?: tools.TimestampValueType;
  private requestToken?: VO.NewsletterSignupRequestTokenType;
  private resends: tools.IntegerNonNegativeType = tools.Int.nonNegative(0);

  public revision: tools.Revision = new tools.Revision(tools.Revision.INITIAL);

  private readonly pending: Array<NewsletterSignupEventType> = [];

  private constructor(
    id: VO.NewsletterSignupIdType,
    readonly deps: Dependencies,
  ) {
    this.id = id;
  }

  static build(
    id: VO.NewsletterSignupIdType,
    events: ReadonlyArray<NewsletterSignupEventType>,
    deps: Dependencies,
  ): NewsletterSignup {
    const newsletterSignup = new NewsletterSignup(id, deps);

    events.forEach((event) => newsletterSignup.apply(event));

    return newsletterSignup;
  }

  static request(
    newsletterSignupId: VO.NewsletterSignupIdType,
    email: VO.NewsletterSignupEmailType,
    createdAt: tools.TimestampValueType,
    requestToken: VO.NewsletterSignupRequestTokenType,
    deps: Dependencies,
  ) {
    const newsletterSignup = new NewsletterSignup(newsletterSignupId, deps);

    const NewsletterSignupRequestedEvent = bg.event(
      Events.NewsletterSignupRequestedEvent,
      NewsletterSignup.getStream(newsletterSignupId),
      { id: newsletterSignupId, email, createdAt, requestToken },
      deps,
    );

    newsletterSignup.record(NewsletterSignupRequestedEvent);

    return newsletterSignup;
  }

  confirm(requestToken: VO.NewsletterSignupRequestTokenType) {
    Invariants.NewsletterSignupIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignupRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });
    Invariants.NewsletterSignupRequestTokenIsActive.enforce({
      now: this.deps.Clock.now(),
      createdAt: this.createdAt!,
    });

    const NewsletterSignupConfirmedEvent = bg.event(
      Events.NewsletterSignupConfirmedEvent,
      NewsletterSignup.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupConfirmedEvent);
  }

  unsubscribe(requestToken: VO.NewsletterSignupRequestTokenType) {
    Invariants.NewsletterSignupIsActive.enforce({ current: this.status });
    Invariants.NewsletterSignupRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });

    const NewsletterSignupUnsubscribedEvent = bg.event(
      Events.NewsletterSignupUnsubscribedEvent,
      NewsletterSignup.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupUnsubscribedEvent);
  }

  resend(requestToken: VO.NewsletterSignupRequestTokenType) {
    Invariants.NewsletterSignupIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignupRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });
    Invariants.NewsletterSignupConfirmationResendCap.enforce({ current: this.resends });

    const NewsletterSignupConfirmationResentEvent = bg.event(
      Events.NewsletterSignupConfirmationResentEvent,
      NewsletterSignup.getStream(this.id),
      {
        id: this.id,
        email: this.email!,
        requestToken: this.requestToken!,
        resend: tools.Int.nonNegative(this.resends + 1),
      },
      this.deps,
    );

    this.record(NewsletterSignupConfirmationResentEvent);
  }

  expire() {
    Invariants.NewsletterSignupIsUnconfirmed.enforce({ current: this.status });
    // TODO matches
    Invariants.NewsletterSignupRequestTokenIsExpired.enforce({
      now: this.deps.Clock.now(),
      createdAt: this.createdAt!,
    });

    const NewsletterSignupExpiredEvent = bg.event(
      Events.NewsletterSignupExpiredEvent,
      NewsletterSignup.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignupExpiredEvent);
  }

  pullEvents(): ReadonlyArray<NewsletterSignupEventType> {
    const events = [...this.pending];

    this.pending.length = 0;

    return events;
  }

  private record(event: NewsletterSignupEventType): void {
    this.apply(event);
    this.pending.push(event);
  }

  private apply(event: NewsletterSignupEventType): void {
    switch (event.name) {
      case Events.NEWSLETTER_SIGNUP_REQUESTED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignupStatusEnum.unconfirmed;
        this.email = event.payload.email;
        this.requestToken = event.payload.requestToken;
        this.createdAt = event.payload.createdAt;
        break;
      }

      case Events.NEWSLETTER_SIGNUP_CONFIRMED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignupStatusEnum.active;
        break;
      }

      case Events.NEWSLETTER_SIGNUP_UNSUBSCRIBED_EVENT:
      case Events.NEWSLETTER_SIGNUP_EXPIRED_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.status = VO.NewsletterSignupStatusEnum.draft;
        this.requestToken = undefined;
        this.createdAt = undefined;
        break;
      }

      case Events.NEWSLETTER_SIGNUP_CONFIRMATION_RESENT_EVENT: {
        this.revision = new tools.Revision(event.revision ?? this.revision.next().value);
        this.resends++;
        break;
      }
    }
  }

  static getStream(id: VO.NewsletterSignupIdType) {
    return `newsletter_signup_${id}`;
  }
}
