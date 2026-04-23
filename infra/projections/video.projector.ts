import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { eq } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Showcase.Aggregates.VideoEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class VideoProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Showcase.Events.VIDEO_UPLOADED_EVENT,
      deps.EventHandler.handle(this.onVideoUploadedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.VIDEO_DELETED_EVENT,
      deps.EventHandler.handle(this.onVideoDeletedEvent.bind(this)),
    );
  }

  async onVideoUploadedEvent(event: Showcase.Events.VideoUploadedEventType) {
    await db.insert(Schema.videos).values({
      id: event.payload.id,
      revision: event.revision,
      key: event.payload.key,
      title: event.payload.title,
      date: event.payload.date,
    });
  }

  async onVideoDeletedEvent(event: Showcase.Events.VideoDeletedEventType) {
    await db.delete(Schema.videos).where(eq(Schema.videos.id, event.payload.id));
  }
}
