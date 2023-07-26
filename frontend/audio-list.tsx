import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as types from "./types";
import * as UI from "./ui";

import { Audio } from "./audio";
import { ResourceFilters } from "./resource-filters";

export function AudioList() {
  const t = bg.useTranslations();

  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    label: "status",
  });

  const filters = { status: statusFilter.query };
  const audios = useQuery(["audios", filters], () => api.Audio.list(filters));

  if (audios.isLoading) {
    return <UI.Text data-mx="auto">{t("audio.list.loading")}</UI.Text>;
  }

  if (audios.isError) {
    return <UI.Text data-mx="auto">{t("audio.list.error")}</UI.Text>;
  }

  if (audios.data?.length === 0) {
    return <UI.Text data-mx="auto">{t("audio.list.empty")}</UI.Text>;
  }

  return (
    <>
      <ResourceFilters key={statusFilter.query} {...statusFilter} />

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {audios.data?.map((audio) => (
          <Audio key={audio.id} {...audio} />
        ))}
      </ul>
    </>
  );
}
