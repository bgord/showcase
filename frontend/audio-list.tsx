import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQuery } from "react-query";

import * as types from "./types";
import * as api from "./api";

import { AudioEdit } from "./audio-edit";
import { AudioDelete } from "./audio-delete";
import { AudioUnpublish } from "./audio-unpublish";
import { AudioPublish } from "./audio-publish";

import { AudioPlayer } from "./audio-player";

export function AudioList() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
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
        <li key={audio.id} data-display="flex" data-wrap="nowrap" data-gap="24">
          <div
            data-display="flex"
            data-direction="column"
            data-fs="12"
            data-max-width="768"
            data-width="100%"
          >
            <div
              data-display="flex"
              data-cross="baseline"
              data-wrap="nowrap"
              data-gap="12"
              data-max-width="100%"
            >
              <strong
                data-lh="20"
                data-color="gray-600"
                data-transform="truncate"
                title={audio.title}
              >
                {audio.title}
              </strong>

              <div data-transform="nowrap" data-ml="auto" data-color="gray-500">
                {audio.date}
              </div>
            </div>

            {bg.getSafeWindow() && (
              <AudioPlayer url={audio.name} data-my="12" />
            )}

            <div data-display="flex" data-cross="center" data-gap="12">
              {[
                types.AudioStatusEnum.uploaded,
                types.AudioStatusEnum.unpublished,
              ].includes(audio.status as types.AudioStatusEnum) && (
                <AudioPublish id={audio.id} />
              )}

              {audio.status === types.AudioStatusEnum.published && (
                <AudioUnpublish id={audio.id} />
              )}

              <span
                data-self="center"
                data-bg="gray-100"
                data-color="gray-800"
                data-px="12"
              >
                {audio.status}
              </span>

              {[
                types.AudioStatusEnum.uploaded,
                types.AudioStatusEnum.unpublished,
              ].includes(audio.status as types.AudioStatusEnum) && (
                <span
                  data-color="gray-500"
                  title={bg.DateFormatter.datetime(audio.uploadedAt.raw)}
                >
                  {t("audio.uploaded")} {audio.uploadedAt.relative}
                </span>
              )}

              {types.AudioStatusEnum.published === audio.status && (
                <span
                  data-color="gray-500"
                  title={bg.DateFormatter.datetime(audio.publishedAt?.raw)}
                >
                  {t("audio.published")} {audio.publishedAt?.relative}
                </span>
              )}

              <div data-ml="auto">{prettyBytes(audio.sizeInBytes)}</div>
            </div>

            <div data-display="flex" data-gap="6" data-mt="6">
              {audio.status !== types.AudioStatusEnum.published && (
                <AudioDelete id={audio.id} />
              )}

              {audio.status !== types.AudioStatusEnum.published && (
                <AudioEdit {...audio} />
              )}

              <button
                class="c-button"
                data-variant="with-icon"
                type="button"
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${audio.name}`,
                    onSuccess: () => {
                      notify({ message: "audio.link.copied" });
                    },
                  })
                }
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              <bg.OutboundLink data-display="flex" href={`/${audio.name}`}>
                <button class="c-button" data-variant="with-icon">
                  <Icons.Download
                    width="20"
                    height="20"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              {audio.status === types.AudioStatusEnum.published && (
                <bg.OutboundLink
                  data-display="flex"
                  href={`/showcase#${audio.id}`}
                >
                  <button class="c-button" data-variant="with-icon">
                    <Icons.EyeAlt
                      width="20"
                      height="20"
                      data-color="gray-700"
                    />
                  </button>
                </bg.OutboundLink>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
