import { RoutableProps } from "preact-router";
import { h } from "preact";

import { MusicUpload } from "./music-upload";

export function Music(_props: RoutableProps) {
  return (
    <main data-display="flex" data-direction="column" data-m="48" data-gap="72">
      <MusicUpload />
    </main>
  );
}
