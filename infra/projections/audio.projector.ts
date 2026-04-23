import type * as bg from "@bgord/bun";
import * as Showcase from "+showcase";
import { eq } from "drizzle-orm";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";

type Dependencies = {
  EventBus: bg.EventBusPort<Showcase.Aggregates.AudioEventType>;
  EventHandler: bg.EventHandlerStrategy;
};

export class AudioProjector {
  constructor(deps: Dependencies) {
    deps.EventBus.on(
      Showcase.Events.AUDIO_UPLOADED_EVENT,
      deps.EventHandler.handle(this.onAudioUploadedEvent.bind(this)),
    );
    deps.EventBus.on(
      Showcase.Events.AUDIO_DELETED_EVENT,
      deps.EventHandler.handle(this.onAudioDeletedEvent.bind(this)),
    );
  }

  async onAudioUploadedEvent(event: Showcase.Events.AudioUploadedEventType) {
    await db
      .insert(Schema.audios)
      .values({
        id: event.payload.id,
        revision: event.revision,
        key: event.payload.key,
        title: event.payload.title,
        date: event.payload.date,
      });
  }

  async onAudioDeletedEvent(event: Showcase.Events.AudioDeletedEventType) {
    await db.delete(Schema.audios).where(eq(Schema.audios.id, event.payload.id));
  }
}
