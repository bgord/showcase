import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Events from "+newsletter/events";
import * as Invariants from "+newsletter/invariants";
import * as VO from "+newsletter/value-objects";

export type NewsletterSignUpEventType =
  | Events.NewsletterSignUpRequestedEventType
  | Events.NewsletterSignUpConfirmedEventType
  | Events.NewsletterSignUpExpiredEventType
  | Events.NewsletterSignUpUnsubscribedEventType
  | Events.NewsletterSignUpConfirmationResentEventType;

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
};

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
    const newsletterSignUp = new NewsletterSignUp(id, deps);

    events.forEach((event) => newsletterSignUp.apply(event));

    return newsletterSignUp;
  }

  static request(
    newsletterSignUpId: VO.NewsletterSignUpIdType,
    email: VO.NewsletterSignUpEmailType,
    createdAt: tools.TimestampValueType,
    requestToken: VO.NewsletterSignUpRequestTokenType,
    deps: Dependencies,
  ) {
    const newsletterSignUp = new NewsletterSignUp(newsletterSignUpId, deps);

    const NewsletterSignupRequestedEvent = bg.event(
      Events.NewsletterSignUpRequestedEvent,
      NewsletterSignUp.getStream(newsletterSignUpId),
      { id: newsletterSignUpId, email, createdAt, requestToken },
      deps,
    );

    newsletterSignUp.record(NewsletterSignupRequestedEvent);

    return newsletterSignUp;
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
      cutoff: NewsletterSignUp.CUTOFF,
    });

    const NewsletterSignUpConfirmedEvent = bg.event(
      Events.NewsletterSignUpConfirmedEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignUpConfirmedEvent);
  }

  unsubscribe(requestToken: VO.NewsletterSignUpRequestTokenType) {
    Invariants.NewsletterSignUpIsActive.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });

    const NewsletterSignUpUnsubscribedEvent = bg.event(
      Events.NewsletterSignUpUnsubscribedEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignUpUnsubscribedEvent);
  }

  resend(requestToken: VO.NewsletterSignUpRequestTokenType) {
    Invariants.NewsletterSignUpIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenMatches.enforce({
      current: this.requestToken!,
      incoming: requestToken,
    });
    Invariants.NewsletterSignUpConfirmationResendCap.enforce({
      current: this.resendCount,
      resendCap: NewsletterSignUp.RESEND_CAP,
    });

    const NewsletterSignUpConfirmationResentEvent = bg.event(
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

    this.record(NewsletterSignUpConfirmationResentEvent);
  }

  expire() {
    Invariants.NewsletterSignUpIsUnconfirmed.enforce({ current: this.status });
    Invariants.NewsletterSignUpRequestTokenIsExpired.enforce({
      now: this.deps.Clock.now(),
      createdAt: this.createdAt!,
      cutoff: NewsletterSignUp.CUTOFF,
    });

    const NewsletterSignUpExpiredEvent = bg.event(
      Events.NewsletterSignUpExpiredEvent,
      NewsletterSignUp.getStream(this.id),
      { id: this.id },
      this.deps,
    );

    this.record(NewsletterSignUpExpiredEvent);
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

  static getStream(id: VO.NewsletterSignUpIdType): bg.EventStreamType {
    return v.parse(bg.EventStream, `newsletter_sign_up_${id}`);
  }
}
