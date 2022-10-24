import { z } from "zod";
import { EventType } from "@bgord/node";
import { db } from "../db";

import * as Events from "../events";

type AcceptedEvent =
  | typeof Events.AudioUploadedEvent
  | typeof Events.AudioPublishedEvent
  | typeof Events.AudioUnpublishedEvent
  | typeof Events.AudioDeletedEvent
  | typeof Events.AudioEditedEvent
  | typeof Events.PhotoUploadedEvent
  | typeof Events.PhotoPreparedEvent
  | typeof Events.PhotoPublishedEvent
  | typeof Events.PhotoUnpublishedEvent
  | typeof Events.PhotoDeletedEvent
  | typeof Events.PhotoEditedEvent
  | typeof Events.PhotoSpotlightedEvent
  | typeof Events.PhotoUnspotlightedEvent;
type AcceptedEventType = z.infer<AcceptedEvent>;

export class EventRepository {
  static async find<T extends AcceptedEvent[]>(
    acceptedEvents: T,
    stream?: EventType["stream"]
  ): Promise<z.infer<T[0]>[]> {
    const acceptedEventNames = acceptedEvents.map(
      (acceptedEvent) => acceptedEvent._def.shape().name._def.value
    );

    const events = await db.event.findMany({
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
    await db.event.create({
      data: { ...event, payload: JSON.stringify(event.payload) },
    });

    Events.emittery.emit(event.name, event);
  }
}
