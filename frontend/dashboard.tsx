import { RoutableProps } from "preact-router";
import { h } from "preact";

import * as types from "./types";
import { PhotoUpload } from "./photo-upload";
import { PhotoList } from "./photo-list";

export type InitialDashboardDataType = {
  photos: types.PhotoType[];
};

export function Dashboard(_props: RoutableProps) {
  return (
    <main data-display="flex" data-direction="column" data-m="48" data-gap="72">
      <PhotoUpload />
      <PhotoList />
    </main>
  );
}
