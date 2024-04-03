import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as types from "./types";
import * as UI from "./ui";
import * as Resource from "./resource";

import { Audio } from "./audio";

export function AudioList() {
  const t = bg.useTranslations();

  const search = bg.useClientSearch();
  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    name: "status",
  });
  const filters = { status: statusFilter.query };

  const audiosQuery = useQuery(api.keys.audios(filters), () =>
    api.Audio.list(filters)
  );

  const audios =
    audiosQuery.data?.filter((audio) => search.filterFn(audio.title)) ?? [];

  if (audiosQuery.isLoading) {
    return <UI.Text data-mx="auto">{t("audio.list.loading")}</UI.Text>;
  }

  if (audiosQuery.isError) {
    return <UI.Text data-mx="auto">{t("audio.list.error")}</UI.Text>;
  }

  return (
    <>
      <div data-display="flex" data-cross="end" data-gap="24" data-mb="12">
        <UI.Search {...search} placeholder={t("audios.search.placeholder")} />
        <Resource.Filters key={statusFilter.query} {...statusFilter} />
        <button
          type="button"
          class="c-button"
          onClick={bg.Fields.clearAll([statusFilter, search])}
          disabled={bg.Fields.allUnchanged([statusFilter && search])}
          data-variant="bare"
        >
          {t("app.clear")}
        </button>
        <Resource.Count singular="audio" value={audios.length} />
      </div>

      {audios.length === 0 && (
        <UI.Text data-mx="auto">{t("audio.list.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {audios.map((audio) => (
          <Audio key={audio.id} {...audio} />
        ))}
      </ul>
    </>
  );
}
