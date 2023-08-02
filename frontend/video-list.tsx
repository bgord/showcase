import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as types from "./types";
import * as UI from "./ui";

import { Video } from "./video";

export function VideoList() {
  const t = bg.useTranslations();

  const search = bg.useClientSearch();
  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    name: "status",
  });
  const filters = { status: statusFilter.query };

  const videosQuery = useQuery(["videos", filters], () =>
    api.Video.list(filters)
  );

  const videos =
    videosQuery.data?.filter((video) => search.filterFn(video.title)) ?? [];

  if (videosQuery.isLoading) {
    return <UI.Text data-mx="auto">{t("video.list.loading")}</UI.Text>;
  }

  if (videosQuery.isError) {
    return <UI.Text data-mx="auto">{t("video.list.error")}</UI.Text>;
  }

  return (
    <>
      <div data-display="flex" data-cross="end" data-gap="24" data-mb="12">
        <UI.Search {...search} placeholder={t("videos.search.placeholder")} />
        <UI.Resource.Filters key={statusFilter.query} {...statusFilter} />
        <button
          type="button"
          class="c-button"
          onClick={bg.exec([statusFilter.clear, search.clear])}
          disabled={statusFilter.unchanged && search.query === ""}
          data-variant="bare"
        >
          {t("app.clear")}
        </button>
        <UI.Resource.Count
          singular="video"
          value={videos.length}
          data-mb="6"
          data-ml="24"
        />
      </div>

      {videos.length === 0 && (
        <UI.Text data-mx="auto">{t("video.list.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {videos.map((video) => (
          <Video key={video.id} {...video} />
        ))}
      </ul>
    </>
  );
}
