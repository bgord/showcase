import * as bg from "@bgord/node";

import * as Showcase from "./";
import * as Publishing from "../publishing";
import * as History from "../history";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onAudioUploadedEventHandler =
  EventHandler.handle<Showcase.Events.AudioUploadedEventType>(async (event) => {
    await Showcase.Repos.AudioRepository.create(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.audio.uploaded",
      correlationId: event.payload.resourceId,
      payload: { title: event.payload.title },
    });
  });

export const onAudioEditedEventHandler =
  EventHandler.handle<Showcase.Events.AudioEditedEventType>(async (event) => {
    await Showcase.Repos.AudioRepository.edit(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.audio.edited",
      correlationId: event.payload.id,
      payload: { title: event.payload.title, date: event.payload.date },
    });
  });

export const onAudioDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async (event) => {
      if (event.payload.kind === Publishing.VO.ResourceKindEnum.audio) {
        await Showcase.Services.AudioFile.delete(event.payload.id);

        await History.Services.HistoryPopulator.clear({
          correlationId: event.payload.id,
        });
      }
    },
  );

export const onPhotoUploadedEventHandler =
  EventHandler.handle<Showcase.Events.PhotoUploadedEventType>(async (event) => {
    await Showcase.Repos.PhotoRepository.create(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.photo.uploaded",
      correlationId: event.payload.resourceId,
      payload: { title: event.payload.title },
    });
  });

export const onPhotoEditedEventHandler =
  EventHandler.handle<Showcase.Events.PhotoEditedEventType>(async (event) => {
    await Showcase.Repos.PhotoRepository.edit(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.photo.edited",
      correlationId: event.payload.id,
      payload: {
        title: event.payload.title,
        location: event.payload.location,
        date: event.payload.date,
      },
    });
  });

export const onPhotoRejectedEventHandler =
  EventHandler.handle<Showcase.Events.PhotoRejectedEventType>(async (event) => {
    const id = event.payload.id;
    const resource = await Publishing.Aggregates.Resource.build(id);
    await resource.delete();
  });

export const onPhotoDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async (event) => {
      if (event.payload.kind === Publishing.VO.ResourceKindEnum.photo) {
        await Showcase.Services.PhotoFile.delete(event.payload.id);
        await History.Services.HistoryPopulator.clear({
          correlationId: event.payload.id,
        });
      }
    },
  );

export const onVideoUploadedEventHandler =
  EventHandler.handle<Showcase.Events.VideoUploadedEventType>(async (event) => {
    await Showcase.Repos.VideoRepository.create(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.video.uploaded",
      correlationId: event.payload.resourceId,
      payload: { title: event.payload.title },
    });
  });

export const onVideoEditedEventHandler =
  EventHandler.handle<Showcase.Events.VideoEditedEventType>(async (event) => {
    await Showcase.Repos.VideoRepository.edit(event.payload);

    await History.Services.HistoryPopulator.populate({
      createdAt: BigInt(Date.now()),
      operation: "history.video.edited",
      correlationId: event.payload.id,
      payload: { title: event.payload.title, date: event.payload.date },
    });
  });

export const onVideoDeletedEventHandler =
  EventHandler.handle<Publishing.Events.ResourceDeletedEventType>(
    async (event) => {
      if (event.payload.kind === Publishing.VO.ResourceKindEnum.video) {
        await Showcase.Services.VideoFile.delete(event.payload.id);

        await History.Services.HistoryPopulator.clear({
          correlationId: event.payload.id,
        });
      }
    },
  );
