import * as bg from "@bgord/frontend";
import { h } from "preact";
import { useQuery } from "react-query";

import * as api from "./api";
import * as UI from "./ui";

import { Audio } from "./audio";

export function AudioList() {
  const t = bg.useTranslations();

  const audios = useQuery("audios", api.Audio.list);

  if (audios.isLoading) {
    return <UI.Text data-mx="auto">{t("audio.list.loading")}</UI.Text>;
  }

  if (audios.isError) {
    return <UI.Text data-mx="auto">{t("audio.list.error")}</UI.Text>;
  }

  return (
    <ul
      data-display="flex"
      data-direction="column"
      data-gap="24"
      data-max-width="100%"
    >
      {audios.data?.map((audio) => (
        <Audio key={audio.id} {...audio} />
      ))}
    </ul>
  );
}
