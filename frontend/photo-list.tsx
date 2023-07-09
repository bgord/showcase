import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQuery } from "react-query";

import * as types from "./types";
import * as api from "./api";

import { PhotoEdit } from "./photo-edit";
import { PhotoDelete } from "./photo-delete";
import { PhotoUnpublish } from "./photo-unpublish";
import { PhotoPublish } from "./photo-publish";

export function PhotoList() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const photos = useQuery("photos", api.getPhotoList);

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
    <ul data-display="flex" data-direction="column" data-gap="48">
      {photos.data?.map((photo) => (
        <li key={photo.id} data-display="flex" data-wrap="nowrap" data-gap="24">
          <div
            data-display="flex"
            data-main="end"
            style={bg.Rhythm.base().times(13).minWidth}
          >
            <img
              src={`/${photo.name}`}
              alt={photo.title}
              height={114}
              data-bw="1"
              data-bc="gray-300"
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
                data-color="gray-600"
                data-transform="truncate"
                title={photo.title}
              >
                {photo.title}
              </strong>

              <div data-transform="nowrap" data-ml="auto" data-color="gray-500">
                {`${photo.location} // ${photo.date}`}
              </div>
            </div>

            <div data-display="flex" data-cross="center" data-gap="12">
              <span>
                {photo.width} x {photo.height}
              </span>

              <span>{prettyBytes(photo.sizeInBytes)}</span>
            </div>

            <div data-display="flex" data-cross="center" data-gap="12">
              {[
                types.PhotoStatusEnum.uploaded,
                types.PhotoStatusEnum.unpublished,
              ].includes(photo.status as types.PhotoStatusEnum) && (
                <PhotoPublish id={photo.id} />
              )}

              {photo.status === types.PhotoStatusEnum.published && (
                <PhotoUnpublish id={photo.id} />
              )}

              <span
                data-self="center"
                data-bg="gray-100"
                data-color="gray-800"
                data-px="12"
              >
                {photo.status}
              </span>

              {[
                types.PhotoStatusEnum.uploaded,
                types.PhotoStatusEnum.unpublished,
              ].includes(photo.status as types.PhotoStatusEnum) && (
                <span
                  data-color="gray-500"
                  title={bg.DateFormatter.datetime(photo.uploadedAt.raw)}
                >
                  {t("photo.uploaded")} {photo.uploadedAt.relative}
                </span>
              )}

              {photo.status === types.PhotoStatusEnum.published && (
                <span
                  data-color="gray-500"
                  title={bg.DateFormatter.datetime(photo.publishedAt?.raw)}
                >
                  {t("photo.published")} {photo.publishedAt?.relative}
                </span>
              )}
            </div>

            <div data-display="flex" data-gap="6" data-mt="6">
              <bg.OutboundLink data-display="flex" href={`/${photo.name}`}>
                <button class="c-button" data-variant="with-icon">
                  <Icons.OpenNewWindow
                    width="20"
                    height="20"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              {photo.status !== types.PhotoStatusEnum.published && (
                <PhotoDelete id={photo.id} />
              )}

              {photo.status !== types.PhotoStatusEnum.published && (
                <PhotoEdit {...photo} />
              )}

              <button
                class="c-button"
                data-variant="with-icon"
                type="button"
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${photo.originalName}`,
                    onSuccess: () => notify({ message: "photo.link.copied" }),
                  })
                }
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              <bg.OutboundLink
                data-display="flex"
                href={`/photo/${photo.id}/download`}
              >
                <button class="c-button" data-variant="with-icon">
                  <Icons.Download
                    width="20"
                    height="20"
                    data-color="gray-700"
                  />
                </button>
              </bg.OutboundLink>

              {photo.status === types.PhotoStatusEnum.published && (
                <bg.OutboundLink
                  data-display="flex"
                  href={`/showcase#${photo.id}`}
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
