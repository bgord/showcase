import * as bg from "@bgord/node";

import * as Showcase from "./";

import * as infra from "../../infra";

const EventHandler = new bg.EventHandler(infra.logger);

export const onAudioUploadedEventHandler =
  EventHandler.handle<Showcase.Events.AudioUploadedEventType>(async (event) => {
    await Showcase.Repos.AudioRepository.create(event.payload);
  });

export const onAudioEditedEventHandler =
  EventHandler.handle<Showcase.Events.AudioEditedEventType>(async (event) => {
    await Showcase.Repos.AudioRepository.edit(event.payload);
  });
