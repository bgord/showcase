import * as bg from "@bgord/frontend";
import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { PhotoUpload } from "./photo-upload";
import { PhotoList } from "./photo-list";

export type InitialPhotosDataType = {
  photos: types.PhotoType[];
};

export function Photos(_props: RoutableProps) {
  return (
    <main
      data-display="flex"
      data-direction="column"
      data-gap="48"
      data-mx="auto"
      data-width="100%"
      data-md-px="6"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <PhotoUpload />
      <PhotoList />
    </main>
  );
}
