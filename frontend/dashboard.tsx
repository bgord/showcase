import { RoutableProps } from "preact-router";
import { h } from "preact";
import * as bg from "@bgord/frontend";

export type InitialDashboardDataType = {};

export function Dashboard(props: RoutableProps) {
  return (
    <main
      data-display="flex"
      data-main="center"
      data-mx="auto"
      data-my="48"
      data-md-mt="12"
      data-md-mb="72"
      data-max-width="1296"
    >
      protected dashboard autodeployed
    </main>
  );
}
