import { z } from "zod";
import { EventType } from "@bgord/node";

import * as Events from "../events";
import * as infra from "../infra";

import * as Publishing from "../modules/publishing";

type AcceptedEvent =
  | typeof Events.AudioUploadedEvent
  | typeof Events.AudioPublishedEvent
  | typeof Events.AudioUnpublishedEvent
  | typeof Events.AudioDeletedEvent
  | typeof Events.AudioEditedEvent
  | typeof Events.PhotoUploadedEvent
  | typeof Events.PhotoPublishedEvent
  | typeof Events.PhotoUnpublishedEvent
  | typeof Events.PhotoDeletedEvent
  | typeof Events.PhotoEditedEvent
  | typeof Publishing.Events.ResourceCreatedEvent
  | typeof Publishing.Events.ResourcePublishedEvent
  | typeof Publishing.Events.ResourceUnpublishedEvent
  | typeof Publishing.Events.ResourceDeletedEvent;
type AcceptedEventType = z.infer<AcceptedEvent>;

export class EventStore {
  static async find<T extends AcceptedEvent[]>(
    acceptedEvents: T,
    stream?: EventType["stream"]
  ): Promise<z.infer<T[0]>[]> {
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
        (event: z.infer<T[0]> | undefined): event is z.infer<T[0]> =>
          event !== undefined
      );
  }

  static async save(event: AcceptedEventType) {
    await infra.db.event.create({
      data: { ...event, payload: JSON.stringify(event.payload) },
    });

    Events.emittery.emit(event.name, event);
  }
}
