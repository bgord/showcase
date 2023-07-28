import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as UI from "./ui";
import * as types from "./types";

import { Photo } from "./photo";
import { ResourceFilters } from "./resource-filters";

export function PhotoList() {
  const t = bg.useTranslations();

  const statusFilter = bg.useUrlFilter({
    enum: types.ResourceStatusEnum,
    label: "status",
  });

  const filters = { status: statusFilter.query };
  const photos = useQuery(["photos", filters], () => api.Photo.list(filters));

  if (photos.isLoading) {
    return <UI.Text data-mx="auto">{t("photo.list.loading")}</UI.Text>;
  }

  if (photos.isError) {
    return <UI.Text data-mx="auto">{t("photo.list.error")}</UI.Text>;
  }

  return (
    <>
      <ResourceFilters key={statusFilter.query} {...statusFilter} />

      {photos.data?.length === 0 && (
        <UI.Text data-mx="auto">{t("photo.list.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
        data-pb="48"
      >
        {photos.data?.map((photo) => (
          <Photo key={photo.id} {...photo} />
        ))}
      </ul>
    </>
  );
}
