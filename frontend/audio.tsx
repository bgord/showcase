import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQueryClient } from "react-query";

import * as types from "./types";
import * as UI from "./ui";

import { AudioEdit } from "./audio-edit";

import { ResourcePublish } from "./resource-publish";
import { ResourceUnpublish } from "./resource-unpublish";
import { ResourceDelete } from "./resource-delete";
import { ResourcePreview } from "./resource-preview";
import { ResourcePublishedAt } from "./resource-published-at";
import { ResourceUploadedAt } from "./resource-uplaoded-at";
import { ResourceStatus } from "./resource-status";
import { ResourceHistory } from "./resource-history";
import { ResourceScheduledFor } from "./resource-scheduled-for";
import { ResourceSchedule } from "./resource-schedule";
import { ResourceCancel } from "./resource-cancel";
import { ResourceRefresh } from "./resource-refresh";

import { AudioPlayer } from "./audio-player";

export function Audio(props: types.AudioType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();

  const queryClient = useQueryClient();

  return (
    <li
      data-display="flex"
      data-gap="24"
      data-max-width="100%"
      data-p="6"
      data-bw="1"
      data-bc="gray-300"
    >
      <div
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-width="100%"
      >
        <div
          data-display="flex"
          data-main="between"
          data-cross="baseline"
          data-wrap="nowrap"
          data-gap="12"
          data-max-width="100%"
          data-bcb="gray-300"
          data-bwb="1"
          data-pb="3"
        >
          <UI.Text
            data-fw="700"
            title={props.title}
            data-transform="truncate"
            data-max-width="100%"
          >
            {props.title}
          </UI.Text>

          <UI.Text>{props.date}</UI.Text>
        </div>

        {bg.getSafeWindow() && <AudioPlayer url={props.name} />}

        <div data-display="flex" data-cross="center" data-gap="12">
          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourcePublish
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourceSchedule
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.scheduled && (
            <ResourceCancel
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.scheduled && (
            <ResourceRefresh
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <ResourceUnpublish
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          <ResourceStatus {...props.Resource} />

          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourceUploadedAt {...props.Resource} />
          )}

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <ResourcePublishedAt {...props.Resource} />
          )}

          {props.Resource.status === types.ResourceStatusEnum.scheduled && (
            <ResourceScheduledFor {...props.Resource} />
          )}

          <UI.Text data-ml="auto">{prettyBytes(props.sizeInBytes)}</UI.Text>
        </div>

        <div data-display="flex" data-gap="6">
          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <AudioEdit {...props} />
          )}

          <bg.OutboundLink data-display="flex" href={`/${props.name}`} download>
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
            <ResourcePreview {...props.Resource} />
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

          {props.Resource.status === types.ResourceStatusEnum.draft && (
            <ResourceDelete
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("audios")}
            />
          )}

          <ResourceHistory data-ml="auto" id={props.Resource.id} />
        </div>
      </div>
    </li>
  );
}
