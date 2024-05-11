import * as bg from "@bgord/frontend";
import { h } from "preact";

import * as types from "./types";

export function PhotoThumbnail(
  props: Pick<types.PhotoType, "title" | "thumbnailName">
) {
  return (
    <div data-display="flex" data-main="end" data-mx="auto" data-gap="12">
      <img
        src={`/${props.thumbnailName}`}
        data-height="100%"
        data-object-fit="contain"
        data-object-position="top-right"
        data-md-object-position="center"
        {...bg.Rhythm().times(13).style.square}
        alt={props.title}
      />
    </div>
  );
}
