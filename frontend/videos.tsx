import * as bg from "@bgord/frontend";
import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { VideoList } from "./video-list";
import { VideoUpload } from "./video-upload";

export type InitialVideosDataType = {
  videos: types.VideoType[];
};

export function Videos(_props: RoutableProps) {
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
      <VideoUpload />
      <VideoList />
    </main>
  );
}
