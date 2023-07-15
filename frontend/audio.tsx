import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQueryClient } from "react-query";

import * as types from "./types";

import { AudioEdit } from "./audio-edit";

import { ResourcePublish } from "./resource-publish";
import { ResourceUnpublish } from "./resource-unpublish";
import { ResourceDelete } from "./resource-delete";

import { AudioPlayer } from "./audio-player";

export function Audio(props: types.AudioType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const queryClient = useQueryClient();

  return (
    <li data-display="flex" data-wrap="nowrap" data-gap="24">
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
            data-color="gray-700"
            data-transform="truncate"
            data-fs="14"
            title={props.title}
          >
            {props.title}
          </strong>

          <div data-transform="nowrap" data-ml="auto" data-color="gray-500">
            {props.date}
          </div>
        </div>

        {bg.getSafeWindow() && <AudioPlayer url={props.name} data-my="12" />}

        <div data-display="flex" data-cross="center" data-gap="12">
          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourcePublish
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <ResourceUnpublish
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          <div class="c-badge" data-self="center" data-px="12">
            {props.Resource.status}
          </div>

          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <span
              data-color="gray-500"
              title={bg.DateFormatter.datetime(props.Resource.createdAt.raw)}
            >
              {t("resource.uploaded_at", {
                when: props.Resource.createdAt.relative,
              })}
            </span>
          )}

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <span
              data-color="gray-500"
              title={bg.DateFormatter.datetime(props.Resource.updatedAt.raw)}
            >
              {t("resource.published_at", {
                when: props.Resource.updatedAt.relative,
              })}
            </span>
          )}

          <div data-ml="auto">{prettyBytes(props.sizeInBytes)}</div>
        </div>

        <div data-display="flex" data-gap="6" data-mt="6">
          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourceDelete
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <AudioEdit {...props} />
          )}

          <button
            class="c-button"
            data-variant="with-icon"
            type="button"
            onClick={() =>
              bg.copyToClipboard({
                text: `${window.location.origin}/${props.name}`,
                onSuccess: () => {
                  notify({ message: "audio.link.copied" });
                },
              })
            }
            title={t("audio.link.copy")}
          >
            <Icons.Copy width="20" height="20" data-color="gray-700" />
          </button>

          <bg.OutboundLink data-display="flex" href={`/${props.name}`}>
            <button
              type="button"
              class="c-button"
              data-variant="with-icon"
              title={t("audio.download")}
            >
              <Icons.Download width="20" height="20" data-color="gray-700" />
            </button>
          </bg.OutboundLink>

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <bg.OutboundLink data-display="flex" href={`/showcase#${props.id}`}>
              <button
                type="button"
                class="c-button"
                data-variant="with-icon"
                title={t("audio.preview")}
              >
                <Icons.EyeAlt width="20" height="20" data-color="gray-700" />
              </button>
            </bg.OutboundLink>
          )}
        </div>
      </div>
    </li>
  );
}
