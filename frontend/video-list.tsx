import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as types from "./types";
import * as UI from "./ui";

import { ResourceFilters } from "./resource-filters";
import { ResourceCount } from "./resource-count";
import { Video } from "./video";

export function VideoList() {
  const t = bg.useTranslations();

  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    name: "status",
  });

  const filters = { status: statusFilter.query };
  const videos = useQuery(["videos", filters], () => api.Video.list(filters));

  if (videos.isLoading) {
    return <UI.Text data-mx="auto">{t("video.list.loading")}</UI.Text>;
  }

  if (videos.isError) {
    return <UI.Text data-mx="auto">{t("video.list.error")}</UI.Text>;
  }

  return (
    <>
      <div
        data-display="flex"
        data-main="between"
        data-cross="end"
        data-mb="12"
      >
        <ResourceFilters key={statusFilter.query} {...statusFilter} />
        <ResourceCount singular="video" value={videos.data?.length} />
      </div>

      {videos.data?.length === 0 && (
        <UI.Text data-mx="auto">{t("video.list.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {videos.data?.map((video) => (
          <Video key={video.id} {...video} />
        ))}
      </ul>
    </>
  );
}
