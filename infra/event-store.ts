import { z } from "zod";
import { EventType } from "@bgord/node";

import * as App from "../app";
import * as infra from "../infra";

import * as Publishing from "../modules/publishing";
import * as Showcase from "../modules/showcase";
import * as History from "../modules/history";
import * as Newsletter from "../modules/newsletter";

type AcceptedEvent =
  | typeof Showcase.Events.AudioUploadedEvent
  | typeof Showcase.Events.AudioEditedEvent
  | typeof Showcase.Events.PhotoUploadedEvent
  | typeof Showcase.Events.PhotoEditedEvent
  | typeof Showcase.Events.PhotoRejectedEvent
  | typeof Showcase.Events.VideoUploadedEvent
  | typeof Showcase.Events.VideoEditedEvent
  | typeof Publishing.Events.ResourceCreatedEvent
  | typeof Publishing.Events.ResourcePublishedEvent
  | typeof Publishing.Events.ResourceRepublishedEvent
  | typeof Publishing.Events.ResourceUnpublishedEvent
  | typeof Publishing.Events.ResourceDeletedEvent
  | typeof Publishing.Events.PublicationScheduledEvent
  | typeof Publishing.Events.PublicationCanceledEvent
  | typeof History.Events.HistoryPopulatedEvent
  | typeof History.Events.HistoryClearedEvent
  | typeof Newsletter.Events.NewsletterSignupRequestedEvent
  | typeof Newsletter.Events.NewsletterConfirmationEmailSentEvent
  | typeof Newsletter.Events.NewsletterSignupConfirmedEvent
  | typeof Newsletter.Events.NewsletterSignupUnsubscribedEvent
  | typeof Newsletter.Events.NewsletterSignupExpiredEvent
  | typeof Newsletter.Events.NewsletterScheduledEvent;
type AcceptedEventType = z.infer<AcceptedEvent>;

export class EventStore {
  static async find<T extends AcceptedEvent[]>(
    acceptedEvents: T,
    stream?: EventType["stream"]
  ): Promise<z.infer<T[number]>[]> {
    const acceptedEventNames = acceptedEvents.map(
      (acceptedEvent) => acceptedEvent._def.shape().name._def.value
    );

    const events = await infra.db.event.findMany({
      where: { name: { in: acceptedEventNames }, stream },
      orderBy: { createdAt: "asc" },
    });

    return events
      .map((event) => ({ ...event, payload: JSON.parse(event.payload) }))
      .map((event) => {
        const parser = acceptedEvents.find(
          (acceptedEvent) =>
            acceptedEvent._def.shape().name._def.value === event.name
        );

        if (!parser) return undefined;

        return parser.parse(event);
      })
      .filter(
        (event: z.infer<T[number]> | undefined): event is z.infer<T[number]> =>
          event !== undefined
      );
  }

  static async save(event: AcceptedEventType) {
    await infra.db.event.create({
      data: { ...event, payload: JSON.stringify(event.payload) },
    });

    App.Events.emittery.emit(event.name, event);
  }
}
