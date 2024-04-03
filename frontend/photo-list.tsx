import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as UI from "./ui";
import * as Resource from "./resource";
import * as types from "./types";

import { Photo } from "./photo";

export function PhotoList() {
  const t = bg.useTranslations();

  const search = bg.useClientSearch();
  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    name: "status",
  });
  const filters = { status: statusFilter.query };

  const photosQuery = useQuery(api.keys.photos(filters), () =>
    api.Photo.list(filters)
  );

  const photos =
    photosQuery.data?.filter((photo) => search.filterFn(photo.title)) ?? [];

  if (photosQuery.isLoading) {
    return <UI.Text data-mx="auto">{t("photo.list.loading")}</UI.Text>;
  }

  if (photosQuery.isError) {
    return <UI.Text data-mx="auto">{t("photo.list.error")}</UI.Text>;
  }

  return (
    <>
      <div data-display="flex" data-cross="end" data-gap="24" data-mb="12">
        <UI.Search {...search} placeholder={t("photos.search.placeholder")} />
        <Resource.Filters key={statusFilter.query} {...statusFilter} />
        <button
          type="button"
          class="c-button"
          onClick={bg.Fields.clearAll([statusFilter, search])}
          disabled={bg.Fields.allUnchanged([statusFilter, search])}
          data-variant="bare"
        >
          {t("app.clear")}
        </button>
        <Resource.Count singular="photo" value={photos.length} />
      </div>

      {photos.length === 0 && (
        <UI.Text data-mx="auto">{t("photo.list.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {photos.map((photo) => (
          <Photo key={photo.id} {...photo} />
        ))}
      </ul>
    </>
  );
}
