import * as bg from "@bgord/frontend";
import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { AudioUpload } from "./audio-upload";
import { AudioList } from "./audio-list";

export type InitialAudiosDataType = {
  audios: types.AudioType[];
};

export function Audios(_props: RoutableProps) {
  return (
    <main
      data-display="flex"
      data-direction="column"
      data-gap="12"
      data-mx="auto"
      data-width="100%"
      data-md-px="6"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <AudioUpload />
      <AudioList />
    </main>
  );
}
