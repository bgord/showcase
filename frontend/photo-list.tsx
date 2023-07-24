import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as UI from "./ui";
import * as types from "./types";

import { Photo } from "./photo";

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
      <div data-display="flex" data-gap="12" data-cross="end">
        <div data-display="flex" data-direction="column">
          <label class="c-label" htmlFor="status">
            {t("resource.status")}
          </label>
          <UI.Select
            id="status"
            name="status"
            value={statusFilter.query}
            onInput={statusFilter.onChange}
          >
            <option selected>{t("all")}</option>

            {statusFilter.options.map((status) => (
              <option value={status}>{t(String(status))}</option>
            ))}
          </UI.Select>
        </div>

        <button
          type="button"
          class="c-button"
          onClick={statusFilter.clear}
          disabled={statusFilter.unchanged}
          data-variant="bare"
        >
          {t("app.clear")}
        </button>
      </div>
      <ul
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-max-width="100%"
      >
        {photos.data?.map((photo) => (
          <Photo key={photo.id} {...photo} />
        ))}
      </ul>
    </>
  );
}
