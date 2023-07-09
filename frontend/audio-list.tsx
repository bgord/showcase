import * as bg from "@bgord/frontend";
import { h } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";

import { Audio } from "./audio";

export function AudioList() {
  const t = bg.useTranslations();

  const audios = useQuery("audios", api.getAudioList);

  if (audios.isLoading) {
    return <div data-transform="upper-first">{t("audio.list.loading")}</div>;
  }

  if (audios.isError) {
    return <div data-transform="upper-first">{t("audio.list.error")}</div>;
  }

  if (audios.isSuccess && audios.data.length === 0) {
    return <div data-transform="upper-first">{t("audio.list.empty")}</div>;
  }

  return (
    <ul data-display="flex" data-direction="column" data-gap="48">
      {audios.data?.map((audio) => (
        <Audio key={audio.id} {...audio} />
      ))}
    </ul>
  );
}
