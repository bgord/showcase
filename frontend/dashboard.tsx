import { RoutableProps } from "preact-router";
import { h } from "preact";

import { PhotoUpload } from "./photo-upload";
import { PhotoList } from "./photo-list";

export type InitialDashboardDataType = {};

export function Dashboard(props: RoutableProps) {
  return (
    <main data-display="flex" data-direction="column" data-m="48">
      <PhotoUpload />
      <PhotoList />
    </main>
  );
}
