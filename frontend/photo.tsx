import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQueryClient } from "react-query";

import * as types from "./types";
import * as UI from "./ui";

import { PhotoEdit } from "./photo-edit";

export function Photo(props: types.PhotoType) {
  const t = bg.useTranslations();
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
              data-object-position="top-right"
              data-md-object-position="center"
              {...bg.Rhythm().times(13).style.square}
            />
          </div>

          <div
            data-display="flex"
            data-direction="column"
            data-grow="1"
            data-gap="3"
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
              <UI.Resource.Status {...props.Resource} />

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <UI.Resource.Publish
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <UI.Resource.Schedule
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <UI.Resource.Cancel
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <UI.Resource.Refresh
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <UI.Resource.Unpublish
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}
            </div>

            {props.Resource.status === types.ResourceStatusEnum.draft && (
              <UI.Resource.UploadedAt {...props.Resource} />
            )}

            {props.Resource.status === types.ResourceStatusEnum.published && (
              <UI.Resource.PublishedAt {...props.Resource} />
            )}

            {props.Resource.status === types.ResourceStatusEnum.scheduled && (
              <UI.Resource.ScheduledFor {...props.Resource} />
            )}

            <div data-display="flex" data-gap="6" data-mt="auto">
              <PhotoEdit {...props} />

              <bg.OutboundLink data-display="flex" href={`/${props.name}`}>
                <button
                  type="button"
                  class="c-button"
                  data-variant="with-icon"
                  title={t("photo.preview")}
                >
                  <Icons.OpenNewWindow
                    width="18"
                    height="18"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              <UI.Resource.Download href={`/${props.name}`} />

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <UI.Resource.Preview {...props.Resource} />
              )}

              {bg.getSafeWindow() && (
                <UI.Resource.LinkCopy
                  link={`${window.location.origin}/${props.name}`}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <UI.Resource.Delete
                  id={props.id as types.ResourceType["id"]}
                  callback={() => queryClient.invalidateQueries("photos")}
                />
              )}

              <UI.Resource.History data-ml="auto" id={props.Resource.id} />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
