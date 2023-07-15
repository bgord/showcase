import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQuery, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

import { PhotoEdit } from "./photo-edit";
import { PhotoDelete } from "./photo-delete";

import { ResourcePublish } from "./resource-publish";
import { ResourceUnpublish } from "./resource-unpublish";

export function Photo(props: types.PhotoType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const photos = useQuery("photos", api.Photo.list);

  if (photos.isLoading) {
    return <div data-transform="upper-first">{t("photo.list.loading")}</div>;
  }

  if (photos.isError) {
    return <div data-transform="upper-first">{t("photo.list.error")}</div>;
  }

  if (photos.isSuccess && photos.data.length === 0) {
    return <div data-transform="upper-first">{t("photo.list.empty")}</div>;
  }

  return (
    <li data-display="flex" data-wrap="nowrap" data-gap="24">
      <div
        data-display="flex"
        data-main="end"
        style={bg.Rhythm.base().times(13).maxWidth}
      >
        <img
          src={`/${props.name}`}
          alt={props.title}
          data-width="100%"
          data-height="100%"
          style={{ objectFit: "contain" }}
        />
      </div>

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
            data-color="gray-700"
            data-transform="truncate"
            data-fs="14"
            title={props.title}
          >
            {props.title}
          </strong>

          <div data-transform="nowrap" data-ml="auto" data-color="gray-500">
            {`${props.location} // ${props.date}`}
          </div>
        </div>

        <div data-display="flex" data-cross="center" data-gap="12">
          <span>
            {props.width} x {props.height}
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

          {props.Resource.status === types.ResourceStatusEnum.published && (
            <ResourceUnpublish
              id={props.id as types.ResourceType["id"]}
              callback={() => queryClient.invalidateQueries("photos")}
            />
          )}

          <div class="c-badge" data-self="center" data-px="12">
            {props.status}
          </div>

          {[
            types.PhotoStatusEnum.uploaded,
            types.PhotoStatusEnum.unpublished,
          ].includes(props.status as types.PhotoStatusEnum) && (
            <span
              data-color="gray-500"
              title={bg.DateFormatter.datetime(props.uploadedAt.raw)}
            >
              {t("photo.uploaded", { when: props.uploadedAt.relative })}
            </span>
          )}

          {props.status === types.PhotoStatusEnum.published &&
            props.publishedAt && (
              <span
                data-color="gray-500"
                title={bg.DateFormatter.datetime(props.publishedAt.raw)}
              >
                {t("photo.published", { when: props.publishedAt.relative })}
              </span>
            )}
        </div>

        <div data-display="flex" data-gap="6" data-mt="6">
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

          {props.status !== types.PhotoStatusEnum.published && (
            <PhotoDelete id={props.id} />
          )}

          {props.status !== types.PhotoStatusEnum.published && (
            <PhotoEdit {...props} />
          )}

          <button
            class="c-button"
            data-variant="with-icon"
            type="button"
            title={t("photo.link.copy")}
            onClick={() =>
              bg.copyToClipboard({
                text: `${window.location.origin}/${props.originalName}`,
                onSuccess: () => notify({ message: "photo.link.copied" }),
              })
            }
          >
            <Icons.Copy width="20" height="20" data-color="gray-700" />
          </button>

          <bg.OutboundLink
            data-display="flex"
            href={`/photo/${props.id}/download`}
          >
            <button
              type="button"
              class="c-button"
              data-variant="with-icon"
              title={t("photo.download")}
            >
              <Icons.Download width="20" height="20" data-color="gray-700" />
            </button>
          </bg.OutboundLink>

          {props.status === types.PhotoStatusEnum.published && (
            <bg.OutboundLink data-display="flex" href={`/showcase#${props.id}`}>
              <button
                type="button"
                class="c-button"
                data-variant="with-icon"
                title={t("photo.preview")}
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
