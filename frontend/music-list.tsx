import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQuery, useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function MusicList() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const musics = useQuery("musics", api.getMusicList);

  if (musics.isLoading) {
    return <div data-transform="upper-first">{t("music.list.loading")}</div>;
  }

  if (musics.isError) {
    return <div data-transform="upper-first">{t("music.list.error")}</div>;
  }

  if (musics.isSuccess && musics.data.length === 0) {
    return <div data-transform="upper-first">{t("music.list.empty")}</div>;
  }

  return (
    <ul data-display="flex" data-direction="column" data-gap="48">
      {musics.data?.map((music) => (
        <li key={music.id} data-display="flex" data-wrap="nowrap" data-gap="24">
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
              data-bcb="gray-200"
              data-bwb="1"
              data-max-width="100%"
            >
              <strong
                data-lh="20"
                data-color="gray-600"
                data-transform="truncate"
                title={music.title}
              >
                {music.title}
              </strong>

              <div data-transform="nowrap" data-ml="auto" data-color="gray-500">
                {music.date}
              </div>
            </div>

            <div data-display="flex" data-cross="center" data-gap="12">
              {music.status === types.MusicStatusEnum.uploaded && (
                <MusicPrepare id={music.id} />
              )}

              <span
                data-self="center"
                data-bg="gray-100"
                data-color="gray-800"
                data-px="12"
              >
                {music.status}
              </span>

              {[types.MusicStatusEnum.uploaded].includes(
                music.status as types.MusicStatusEnum
              ) && (
                <span data-color="gray-500">
                  {t("music.uploaded")} {music.uploadedAt.relative} {" • "}
                  {bg.DateFormatter.datetime(music.uploadedAt.raw)}
                </span>
              )}

              <div data-ml="auto">
                {music.status === types.MusicStatusEnum.uploaded && (
                  <span>{prettyBytes(music.originalSizeInBytes)}</span>
                )}
              </div>
            </div>

            <div data-display="flex" data-gap="24" data-mt="6">
              <button
                class="c-button"
                data-variant="bare"
                type="button"
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${music.originalName}`,
                    onSuccess: () =>
                      notify({ message: t("music.link.copied") }),
                  })
                }
                style={{ border: "none", height: "auto" }}
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              <bg.OutboundLink data-display="flex" href={`/${music.id}`}>
                <Icons.Download width="20" height="20" data-color="gray-700" />
              </bg.OutboundLink>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function MusicPrepare(props: { id: types.MusicType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const prepareMusic = useMutation(api.preparePhoto, {
    onSuccess: () => {
      notify({ message: t("music.prepare.success") });
      queryClient.invalidateQueries("musics");
    },
    onError: () => notify({ message: t("music.prepare.error") }),
  });

  return (
    <button
      class="c-button"
      data-variant="bare"
      type="button"
      onClick={() => prepareMusic.mutate(props.id)}
      disabled={prepareMusic.isLoading}
    >
      {prepareMusic.isIdle && t("music.prepare")}
      {prepareMusic.isLoading && t("music.preparing")}
      {prepareMusic.isSuccess && t("music.prepared")}
      {prepareMusic.isError && t("music.prepare")}
    </button>
  );
}
