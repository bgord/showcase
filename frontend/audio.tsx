import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { AudioUpload } from "./audio-upload";
import { AudioList } from "./audio-list";

export type InitialAudioDataType = {
  audios: types.AudioType[];
};

export function Audio(_props: RoutableProps) {
  return (
    <main data-display="flex" data-direction="column" data-m="48" data-gap="72">
      <AudioUpload />
      <AudioList />
    </main>
  );
}
