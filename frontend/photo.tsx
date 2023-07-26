import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQueryClient } from "react-query";

import * as types from "./types";
import * as UI from "./ui";

import { PhotoEdit } from "./photo-edit";
import { ResourcePublish } from "./resource-publish";
import { ResourceUnpublish } from "./resource-unpublish";
import { ResourcePreview } from "./resource-preview";
import { ResourcePublishedAt } from "./resource-published-at";
import { ResourceUploadedAt } from "./resource-uplaoded-at";
import { ResourceStatus } from "./resource-status";
import { ResourceHistory } from "./resource-history";
import { ResourceDelete } from "./resource-delete";
import { ResourceScheduledFor } from "./resource-scheduled-for";
import { ResourceSchedule } from "./resource-schedule";
import { ResourceCancel } from "./resource-cancel";
import { ResourceRefresh } from "./resource-refresh";

export function Photo(props: types.PhotoType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  return (
    <li
      data-display="flex"
      data-wrap="nowrap"
      data-gap="24"
      data-p="6"
      data-max-width="100%"
      data-bw="1"
      data-bc="gray-300"
    >
      <div
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-width="100%"
        data-fs="12"
      >
        <div
          data-display="flex"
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

          <UI.Text data-transform="nowrap" data-ml="auto">
            {t("photo.description", {
              location: props.location,
              date: props.date,
            })}
          </UI.Text>
        </div>

        <div data-display="flex" data-gap="12">
          <div data-display="flex" data-main="end" data-mx="auto" data-gap="12">
            <img
              src={`/${props.thumbnailName}`}
              alt={props.title}
              data-height="100%"
              data-object-fit="contain"
              data-object-position="right"
              {...bg.Rhythm().times(13).style.square}
            />
          </div>

          <div
            data-display="flex"
            data-direction="column"
            data-grow="1"
            data-gap="6"
          >
            <div data-display="flex" data-cross="center" data-gap="12">
              <span>
                {t("photo.resolution", {
                  width: props.width,
                  height: props.height,
                })}
              </span>

              <span>{prettyBytes(props.sizeInBytes)}</span>
            </div>

            <div data-display="flex" data-cross="center" data-gap="12">
              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <ResourcePublish
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <ResourceSchedule
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <ResourceCancel
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <ResourceRefresh
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <ResourceUnpublish
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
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
            </div>

            <div data-display="flex" data-gap="6" data-mt="auto">
              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <PhotoEdit {...props} />
              )}

              <bg.OutboundLink data-display="flex" href={`/${props.name}`}>
                <button
                  type="button"
                  class="c-button"
                  data-variant="with-icon"
                  title={t("photo.preview")}
                >
                  <Icons.OpenNewWindow
                    width="20"
                    height="20"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              <bg.OutboundLink
                data-display="flex"
                href={`/${props.name}`}
                download
              >
                <button
                  type="button"
                  class="c-button"
                  data-variant="with-icon"
                  title={t("photo.download")}
                >
                  <Icons.Download
                    width="20"
                    height="20"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <ResourcePreview {...props.Resource} />
              )}

              <button
                class="c-button"
                data-variant="with-icon"
                type="button"
                title={t("photo.link.copy")}
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${props.name}`,
                    onSuccess: () => notify({ message: "photo.link.copied" }),
                  })
                }
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <ResourceDelete
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              <ResourceHistory data-ml="auto" id={props.Resource.id} />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
