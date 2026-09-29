// cspell:disable
import { expect } from "bun:test";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type { Session, User } from "better-auth";
import * as v from "valibot";
import type * as Auth from "+auth";
import * as Campaigns from "+campaigns";
import { languages } from "+languages";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";

// IDs
export const correlationId = v.parse(bg.CorrelationId, "00000000-0000-0000-0000-000000000000");
export const revision = new tools.Revision(0);

export const commit = bg.CommitSha.fromString("a".repeat(40)).value;

export const userId = v.parse(bg.UUID, "60aac9b2-2c16-4e94-b024-0951723e0bed");
export const anotherUserId = v.parse(bg.UUID, "cd74d060-d5de-4a81-8ffb-b2dc46cd4451");
export const historyId = v.parse(bg.UUID, "8d79bd87-1709-4c15-b40c-cd0fafaa0113");
export const newsletterSignUpId = v.parse(
  Newsletter.VO.NewsletterSignUpId,
  "11111111-1709-4c15-b40c-cd0fafaa0113",
);
export const resourceId = v.parse(Showcase.VO.ResourceId, "22222222-1709-4c15-b40c-cd0fafaa0113");
export const campaignId = v.parse(Campaigns.VO.CampaignId, "66666666-1709-4c15-b40c-cd0fafaa0113");
export const temporaryFileId = v.parse(bg.UUID, "55555555-1709-4c15-b40c-cd0fafaa0113");

export const newsletterSignUpEmail = v.parse(Newsletter.VO.NewsletterSignUpEmail, "user@example.com");
export const newsletterSignUpRequestToken = v.parse(
  Newsletter.VO.NewsletterSignUpRequestToken,
  "88888888-1709-4c15-b40c-cd0fafaa0113",
);
export const anotherNewsletterSignUpRequestToken = v.parse(
  Newsletter.VO.NewsletterSignUpRequestToken,
  "99999999-1709-4c15-b40c-cd0fafaa0113",
);

export const etag = bg.Hash.fromString("0000000000000000000000000000000000000000000000000000000000000000");

export const photoObjectKey = v.parse(tools.ObjectKey, `resource/photos/${resourceId}/original.webp`);
export const photoThumbnailObjectKey = v.parse(
  tools.ObjectKey,
  `resource/photos/${resourceId}/thumbnail.webp`,
);
export const photoTitle = v.parse(Showcase.VO.Title, "photo title");
export const photoLocation = v.parse(Showcase.VO.Location, "photo location");
export const photoDate = v.parse(tools.DayIsoId, "2025-01-01");

export const audioObjectKey = v.parse(tools.ObjectKey, `resource/audios/${resourceId}/original.wav`);
export const audioTitle = v.parse(Showcase.VO.Title, "audio title");
export const audioDate = v.parse(tools.DayIsoId, "2025-01-01");

export const videoObjectKey = v.parse(tools.ObjectKey, `resource/videos/${resourceId}/original.mp4`);
export const videoTitle = v.parse(Showcase.VO.Title, "video title");
export const videoDate = v.parse(tools.DayIsoId, "2025-01-01");

export const triggerResourcePublishedAudio: Campaigns.VO.CampaignTriggerResourcePublishedType = {
  id: resourceId,
  name: Campaigns.VO.CampaignTriggerName.resource_published,
  kind: Showcase.VO.ResourceKindEnum.audio,
};

export const triggerResourcePublishedVideo: Campaigns.VO.CampaignTriggerResourcePublishedType = {
  id: resourceId,
  name: Campaigns.VO.CampaignTriggerName.resource_published,
  kind: Showcase.VO.ResourceKindEnum.video,
};

export const triggerResourcePublishedPhoto: Campaigns.VO.CampaignTriggerResourcePublishedType = {
  id: resourceId,
  name: Campaigns.VO.CampaignTriggerName.resource_published,
  kind: Showcase.VO.ResourceKindEnum.photo,
};

// Timestamps
export const T0 = tools.Timestamp.fromInstant(Temporal.Instant.from("2025-01-01T00:00:00Z"));
export const T0Date = "Wed, 01 Jan 2025 00:00:00 GMT";

export const hourHasPassedTimestamp = T0;

export const resourceScheduledFor = T0.add(tools.Duration.Days(3));
export const resourceScheduledForNow = T0;

export const expectAnyId = expect.stringMatching(
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
);

export const ip = { server: { requestIP: () => ({ address: "127.0.0.1" }) } };

export const email = v.parse(tools.Email, "user@example.com");
export const contact = { type: "email", address: email } as const;
export const anotherEmail = "another@example.com";

export const revisionHeaders = (revision = 0) => ({
  "if-match": `W/${v.parse(tools.RevisionValue, revision)}`,
});
export const correlationIdHeaders = { "correlation-id": correlationId };
export const correlationIdAndRevisionHeaders = (revision = 0) => ({
  "if-match": `W/${v.parse(tools.RevisionValue, revision)}`,
  "correlation-id": correlationId,
});

export const head = {
  exists: true,
  etag,
  size: tools.Size.fromBytes(1234),
  lastModified: T0,
  mime: tools.Mimes.webp.mime,
};
export const stream = () => new ReadableStream({ start: (controller) => controller.close() });

export const GenericNewsletterSignUpRequestedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_REQUESTED_EVENT",
  payload: { id: newsletterSignUpId, email, requestToken: newsletterSignUpRequestToken, createdAt: T0.ms },
} satisfies Newsletter.Events.NewsletterSignUpRequestedEventType;

export const GenericNewsletterSignUpRequestedInactiveEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_REQUESTED_EVENT",
  payload: {
    id: newsletterSignUpId,
    email,
    requestToken: newsletterSignUpRequestToken,
    createdAt: T0.subtract(Newsletter.Aggregates.NewsletterSignUp.CUTOFF).subtract(tools.Duration.Ms(1)).ms,
  },
} satisfies Newsletter.Events.NewsletterSignUpRequestedEventType;

export const GenericNewsletterSignUpConfirmedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_CONFIRMED_EVENT",
  payload: { id: newsletterSignUpId },
} satisfies Newsletter.Events.NewsletterSignUpConfirmedEventType;

export const GenericNewsletterSignUpUnsubscribedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_UNSUBSCRIBED_EVENT",
  payload: { id: newsletterSignUpId },
} satisfies Newsletter.Events.NewsletterSignUpUnsubscribedEventType;

export const GenericNewsletterSignUpConfirmationResentEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT",
  payload: {
    id: newsletterSignUpId,
    email,
    requestToken: newsletterSignUpRequestToken,
    resend: tools.Int.nonNegative(1),
  },
} satisfies Newsletter.Events.NewsletterSignUpConfirmationResentEventType;

export const GenericNewsletterSignUpConfirmationResentAtTheLimitEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_CONFIRMATION_RESENT_EVENT",
  payload: {
    id: newsletterSignUpId,
    email,
    requestToken: newsletterSignUpRequestToken,
    resend: tools.Int.nonNegative(3),
  },
} satisfies Newsletter.Events.NewsletterSignUpConfirmationResentEventType;

export const GenericNewsletterSignUpExpiredEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Newsletter.Aggregates.NewsletterSignUp.getStream(newsletterSignUpId),
  version: 1,
  commit,
  name: "NEWSLETTER_SIGN_UP_EXPIRED_EVENT",
  payload: { id: newsletterSignUpId },
} satisfies Newsletter.Events.NewsletterSignUpExpiredEventType;

export const GenericResourceCreatedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_CREATED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.audio },
} satisfies Showcase.Events.ResourceCreatedEventType;

export const GenericResourceCreatedPhotoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_CREATED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.photo },
} satisfies Showcase.Events.ResourceCreatedEventType;

export const GenericResourceCreatedVideoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_CREATED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.video },
} satisfies Showcase.Events.ResourceCreatedEventType;

export const GenericResourcePublishedAudioEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLISHED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.audio },
} satisfies Showcase.Events.ResourcePublishedEventType;

export const GenericResourcePublishedVideoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLISHED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.video },
} satisfies Showcase.Events.ResourcePublishedEventType;

export const GenericResourcePublishedPhotoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLISHED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.photo },
} satisfies Showcase.Events.ResourcePublishedEventType;

export const GenericResourceRepublishedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_REPUBLISHED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.audio },
} satisfies Showcase.Events.ResourceRepublishedEventType;

export const GenericResourceUnpublishedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_UNPUBLISHED_EVENT",
  payload: { id: resourceId },
} satisfies Showcase.Events.ResourceUnpublishedEventType;

export const GenericResourceDeletedAudioEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_DELETED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.audio },
} satisfies Showcase.Events.ResourceDeletedEventType;

export const GenericResourceDeletedVideoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_DELETED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.video },
} satisfies Showcase.Events.ResourceDeletedEventType;

export const GenericResourceDeletedPhotoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_DELETED_EVENT",
  payload: { id: resourceId, kind: Showcase.VO.ResourceKindEnum.photo },
} satisfies Showcase.Events.ResourceDeletedEventType;

export const GenericResourcePublicationScheduledEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLICATION_SCHEDULED_EVENT",
  payload: { id: resourceId, scheduledFor: resourceScheduledFor.ms },
} satisfies Showcase.Events.ResourcePublicationScheduledEventType;

export const GenericResourcePublicationCanceledEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLICATION_CANCELED_EVENT",
  payload: { id: resourceId },
} satisfies Showcase.Events.ResourcePublicationCanceledEventType;

export const GenericResourcePublicationScheduledNowEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Resource.getStream(resourceId),
  version: 1,
  commit,
  name: "RESOURCE_PUBLICATION_SCHEDULED_EVENT",
  payload: { id: resourceId, scheduledFor: resourceScheduledForNow.ms },
} satisfies Showcase.Events.ResourcePublicationScheduledEventType;

export const GenericPhotoUploadedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Photo.getStream(resourceId),
  version: 1,
  commit,
  name: "PHOTO_UPLOADED_EVENT",
  payload: {
    id: resourceId,
    original: photoObjectKey,
    thumbnail: photoThumbnailObjectKey,
    title: photoTitle,
    location: photoLocation,
    date: photoDate,
  },
} satisfies Showcase.Events.PhotoUploadedEventType;

export const GenericPhotoDeletedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Photo.getStream(resourceId),
  version: 1,
  commit,
  name: "PHOTO_DELETED_EVENT",
  payload: { id: resourceId },
} satisfies Showcase.Events.PhotoDeletedEventType;

export const GenericAudioUploadedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Audio.getStream(resourceId),
  version: 1,
  commit,
  name: "AUDIO_UPLOADED_EVENT",
  payload: { id: resourceId, key: audioObjectKey, title: audioTitle, date: audioDate },
} satisfies Showcase.Events.AudioUploadedEventType;

export const GenericAudioDeletedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Audio.getStream(resourceId),
  version: 1,
  commit,
  name: "AUDIO_DELETED_EVENT",
  payload: { id: resourceId },
} satisfies Showcase.Events.AudioDeletedEventType;

export const GenericVideoUploadedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Video.getStream(resourceId),
  version: 1,
  commit,
  name: "VIDEO_UPLOADED_EVENT",
  payload: { id: resourceId, key: videoObjectKey, title: videoTitle, date: videoDate },
} satisfies Showcase.Events.VideoUploadedEventType;

export const GenericVideoDeletedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: Showcase.Aggregates.Video.getStream(resourceId),
  version: 1,
  commit,
  name: "VIDEO_DELETED_EVENT",
  payload: { id: resourceId },
} satisfies Showcase.Events.VideoDeletedEventType;

export const GenericCampaignRequestedAudioEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `campaign_${campaignId}`),
  version: 1,
  commit,
  name: "CAMPAIGN_REQUESTED_EVENT",
  payload: { id: campaignId, recipients: tools.Int.nonNegative(1), trigger: triggerResourcePublishedAudio },
} satisfies Campaigns.Events.CampaignRequestedEventType;

export const GenericCampaignRequestedVideoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `campaign_${campaignId}`),
  version: 1,
  commit,
  name: "CAMPAIGN_REQUESTED_EVENT",
  payload: { id: campaignId, recipients: tools.Int.nonNegative(1), trigger: triggerResourcePublishedVideo },
} satisfies Campaigns.Events.CampaignRequestedEventType;

export const GenericCampaignRequestedPhotoEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `campaign_${campaignId}`),
  version: 1,
  commit,
  name: "CAMPAIGN_REQUESTED_EVENT",
  payload: { id: campaignId, recipients: tools.Int.nonNegative(1), trigger: triggerResourcePublishedPhoto },
} satisfies Campaigns.Events.CampaignRequestedEventType;

export const GenericHourHasPassedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, "passage_of_time"),
  version: 1,
  commit,
  name: "HOUR_HAS_PASSED_EVENT",
  payload: { timestamp: hourHasPassedTimestamp.ms },
} satisfies bg.System.Events.HourHasPassedEventType;

export const GenericAccountCreatedEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `account_${userId}`),
  version: 1,
  commit,
  name: "ACCOUNT_CREATED_EVENT",
  payload: { userId, timestamp: T0.ms },
} satisfies Auth.Events.AccountCreatedEventType;

export const GenericUserLanguageSetEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `preferences_${userId}`),
  version: 1,
  commit,
  name: "USER_LANGUAGE_SET_EVENT",
  payload: { userId, language: languages.supported.en },
} satisfies bg.Preferences.Events.UserLanguageSetEventType;

export const GenericUserLanguageSetPLEvent = {
  id: expectAnyId,
  correlationId,
  createdAt: T0.ms,
  stream: v.parse(bg.EventStream, `preferences_${userId}`),
  version: 1,
  commit,
  name: "USER_LANGUAGE_SET_EVENT",
  payload: { userId, language: languages.supported.pl },
} satisfies bg.Preferences.Events.UserLanguageSetEventType;

export const user = {
  name: email,
  email: email,
  emailVerified: false,
  image: null,
  // biome-ignore lint: lint/style/noRestrictedGlobals
  createdAt: new Date(),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  updatedAt: new Date(),
  id: userId,
} satisfies User;

export const anotherUser = {
  name: anotherEmail,
  email: anotherEmail,
  emailVerified: false,
  image: null,
  // biome-ignore lint: lint/style/noRestrictedGlobals
  createdAt: new Date(),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  updatedAt: new Date(),
  id: anotherUserId,
} satisfies User;

export const session: Session = {
  // biome-ignore lint: lint/style/noRestrictedGlobals
  expiresAt: new Date(),
  token: "wyNm82TTSvBtxXSh1mb7lZJ4WF557tv4",
  // biome-ignore lint: lint/style/noRestrictedGlobals
  createdAt: new Date(),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  updatedAt: new Date(),
  ipAddress: "",
  userAgent: "Mozilla/5.0",
  userId,
  id: "JUFCrqCBwFT3MCJV0mAVYSXtLJOkNBVN",
};

export const anotherSession: Session = {
  // biome-ignore lint: lint/style/noRestrictedGlobals
  expiresAt: new Date(),
  token: "XFgejTtN28QI8cDEmE9Yb09yxRwQuGj0",
  // biome-ignore lint: lint/style/noRestrictedGlobals
  createdAt: new Date(),
  // biome-ignore lint: lint/style/noRestrictedGlobals
  updatedAt: new Date(),
  ipAddress: "",
  userAgent: "Mozilla/5.0",
  userId,
  id: "xXHd0LUChE6NiYnQXc8mwij7jjp5kUhs",
};

export const auth = { user, session, path: "/get-session", options: {} } as const;

export const anotherAuth = {
  user: anotherUser,
  session: anotherSession,
  path: "/get-session",
  options: {},
} as const;

export const IntentionalError = "intentional.error" as const;
export const throwIntentionalError = () => {
  throw new Error(IntentionalError);
};
export const throwIntentionalErrorAsync = async () => {
  throw new Error(IntentionalError);
};

export const historyItem = {
  id: v.parse(bg.History.VO.HistoryId, correlationId),
  operation: v.parse(bg.History.VO.HistoryOperation, "user.created"),
  subject: v.parse(bg.History.VO.HistorySubject, userId),
  payload: v.parse(bg.History.VO.HistoryPayload, {}),
  createdAt: T0.ms,
};

export const newsletterSignUp: Newsletter.VO.NewsletterSignUpSnapshot = {
  id: newsletterSignUpId,
  revision: v.parse(tools.RevisionValue, 1),
  email,
  requestToken: newsletterSignUpRequestToken,
  status: Newsletter.VO.NewsletterSignUpStatusEnum.active,
  createdAt: T0.ms,
  updatedAt: T0.ms,
};

export const resourceDraft: Showcase.VO.ResourceSnapshot = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  kind: Showcase.VO.ResourceKindEnum.audio,
  status: Showcase.VO.ResourceStatusEnum.draft,
  createdAt: T0.ms,
  updatedAt: T0.ms,
  scheduledFor: null,
};

export const resourcePublished: Showcase.VO.ResourceSnapshot = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  kind: Showcase.VO.ResourceKindEnum.audio,
  status: Showcase.VO.ResourceStatusEnum.published,
  createdAt: T0.ms,
  updatedAt: T0.ms,
  scheduledFor: null,
};

export const resourceScheduled: Showcase.Queries.ResourceScheduledForPublication = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  kind: Showcase.VO.ResourceKindEnum.audio,
  status: Showcase.VO.ResourceStatusEnum.scheduled,
  createdAt: T0.ms,
  updatedAt: T0.ms,
  scheduledFor: resourceScheduledFor.ms,
};

export const videoResource: Showcase.VO.VideoSnapshot = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  key: videoObjectKey,
  title: videoTitle,
  date: videoDate,
  resource: {
    id: resourceId,
    revision: v.parse(tools.RevisionValue, 1),
    kind: Showcase.VO.ResourceKindEnum.video,
    status: Showcase.VO.ResourceStatusEnum.published,
    createdAt: T0.ms,
    updatedAt: T0.ms,
    scheduledFor: null,
  },
};

export const audioResource: Showcase.VO.AudioSnapshot = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  key: audioObjectKey,
  title: audioTitle,
  date: audioDate,
  resource: {
    id: resourceId,
    revision: v.parse(tools.RevisionValue, 1),
    kind: Showcase.VO.ResourceKindEnum.audio,
    status: Showcase.VO.ResourceStatusEnum.published,
    createdAt: T0.ms,
    updatedAt: T0.ms,
    scheduledFor: null,
  },
};

export const photoResource: Showcase.VO.PhotoSnapshot = {
  id: resourceId,
  revision: v.parse(tools.RevisionValue, 1),
  original: photoObjectKey,
  thumbnail: photoThumbnailObjectKey,
  title: photoTitle,
  date: photoDate,
  location: photoLocation,
  resource: {
    id: resourceId,
    revision: v.parse(tools.RevisionValue, 1),
    kind: Showcase.VO.ResourceKindEnum.photo,
    status: Showcase.VO.ResourceStatusEnum.published,
    createdAt: T0.ms,
    updatedAt: T0.ms,
    scheduledFor: null,
  },
};

export const campaign: Campaigns.VO.CampaignSnapshot = {
  id: campaignId,
  trigger: triggerResourcePublishedAudio,
  recipients: tools.Int.nonNegative(1),
  createdAt: T0.ms,
};

export const GenericSendEmailJob = {
  id: expectAnyId,
  correlationId: correlationId,
  createdAt: T0.ms,
  name: bg.System.Jobs.SEND_EMAIL_JOB,
  revision: v.parse(tools.RevisionValue, 0),
  payload: {
    subject: expect.any(String),
    html: expect.any(String),
    to: email,
    from: v.parse(tools.Email, "abc@example.com"),
  },
} satisfies bg.System.Jobs.SendEmailJobType;

export const wav = new File(
  [new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45])],
  "audio.wav",
);

export const png = new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])], "image.png");

export const pngWithSpaces = new File(
  [new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])],
  "My Photo.png",
);

export const fileWithoutExtension = new File(
  [new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])],
  "image",
);

export const wavWithoutExtension = new File(
  [new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45])],
  "audio",
);

export const mp4WithoutExtension = new File(
  [new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32])],
  "video",
);

export const mp4 = new File(
  [new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32])],
  "video.mp4",
);
