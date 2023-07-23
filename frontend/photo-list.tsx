import * as bg from "@bgord/frontend";
import { h } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as UI from "./ui";

import { Photo } from "./photo";

export function PhotoList() {
  const t = bg.useTranslations();

  const photos = useQuery("photos", api.Photo.list);

  if (photos.isLoading) {
    return <UI.Text data-mx="auto">{t("photo.list.loading")}</UI.Text>;
  }

  if (photos.isError) {
    return <UI.Text data-mx="auto">{t("photo.list.error")}</UI.Text>;
  }

  return (
    <ul
      data-display="flex"
      data-direction="column"
      data-gap="24"
      data-max-width="100%"
    >
      {photos.data?.map((photo) => (
        <Photo key={photo.id} {...photo} />
      ))}
    </ul>
  );
}
