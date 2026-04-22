import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { eq } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Showcase.Aggregates.PhotoEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class PhotoProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Showcase.Events.PHOTO_UPLOADED_EVENT,
      deps.EventHandler.handle(this.onPhotoUploadedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.PHOTO_DELETED_EVENT,
      deps.EventHandler.handle(this.onPhotoDeletedEvent.bind(this)),
    );
  }

  async onPhotoUploadedEvent(event: Showcase.Events.PhotoUploadedEventType) {
    await db.insert(Schema.photos).values({
      id: event.payload.id,
      revision: event.revision,
      originalKey: event.payload.originalKey,
      originalEtag: event.payload.originalEtag,
      thumbnailKey: event.payload.thumbnailKey,
      thumbnailEtag: event.payload.thumbnailEtag,
      title: event.payload.title,
      location: event.payload.location,
      date: event.payload.date,
    });
  }

  async onPhotoDeletedEvent(event: Showcase.Events.PhotoDeletedEventType) {
    await db.delete(Schema.photos).where(eq(Schema.photos.id, event.payload.id));
  }
}
