import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { MusicUpload } from "./music-upload";
import { MusicList } from "./music-list";

export type InitialMusicDataType = {
  musics: types.MusicType[];
};

export function Music(_props: RoutableProps) {
  return (
    <main data-display="flex" data-direction="column" data-m="48" data-gap="72">
      <MusicUpload />
      <MusicList />
    </main>
  );
}
