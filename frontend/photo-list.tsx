import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQuery, useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function PhotoList() {
  const t = bg.useTranslations();
  const photos = useQuery("photos", api.getPhotoList);

  if (photos.isLoading) return <div>Loading photos...</div>;
  if (photos.isError) return <div>Cannot load photos.</div>;

  if (photos.isSuccess && photos.data.length === 0) {
    return <div>Add a photo above.</div>;
  }

  return (
    <ul data-display="flex" data-direction="column" data-gap="48">
      {photos.data?.map((photo) => (
        <li key={photo.id} data-display="flex" data-gap="12">
          {photo.status === types.PhotoStatusEnum.uploaded && (
            <img
              src={`/${photo.originalName}`}
              alt={photo.title}
              height={108}
              data-self="start"
              data-bw="1"
              data-bc="gray-300"
            />
          )}
          {photo.status === types.PhotoStatusEnum.prepared && (
            <img
              src={`/${photo.name}`}
              alt={photo.title}
              height={108}
              data-self="start"
              data-bw="1"
              data-bc="gray-300"
            />
          )}

          <div data-display="flex" data-direction="column" data-mt="3">
            {photo.status === types.PhotoStatusEnum.uploaded && (
              <bg.OutboundLink
                data-display="flex"
                href={`/${photo.originalName}`}
              >
                <Icons.OpenNewWindow
                  width="20"
                  height="20"
                  data-color="gray-700"
                />
              </bg.OutboundLink>
            )}

            {photo.status === types.PhotoStatusEnum.prepared && (
              <bg.OutboundLink data-display="flex" href={`/${photo.name}`}>
                <Icons.OpenNewWindow
                  width="20"
                  height="20"
                  data-color="gray-700"
                />
              </bg.OutboundLink>
            )}
          </div>

          <div data-display="flex" data-direction="column" data-fs="12">
            <strong data-color="gray-600" data-fs="14">
              {photo.title}
            </strong>

            {photo.status === types.PhotoStatusEnum.uploaded && (
              <span>
                {photo.originalWidth} x {photo.originalHeight}
              </span>
            )}
            {photo.status === types.PhotoStatusEnum.prepared && (
              <span>
                {photo.width} x {photo.height}
              </span>
            )}

            {photo.status === types.PhotoStatusEnum.uploaded && (
              <span>{prettyBytes(photo.originalSizeInBytes)}</span>
            )}
            {photo.status === types.PhotoStatusEnum.prepared &&
              photo.sizeInBytes && (
                <span>{prettyBytes(photo.sizeInBytes)}</span>
              )}

            <div data-display="flex" data-gap="12">
              <span
                data-self="center"
                data-bg="gray-100"
                data-color="gray-800"
                data-px="12"
              >
                {photo.status}
              </span>

              {photo.status === types.PhotoStatusEnum.uploaded && (
                <PhotoPrepare id={photo.id} />
              )}

              {photo.status === types.PhotoStatusEnum.prepared && (
                <button class="c-button" data-variant="bare" type="button">
                  {t("photo.publish")}
                </button>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function PhotoPrepare(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const preparePhoto = useMutation(api.preparePhoto, {
    onSuccess: () => {
      notify({ message: t("photo.prepare.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.prepare.error") }),
  });

  return (
    <button
      class="c-button"
      data-variant="bare"
      type="button"
      onClick={() => preparePhoto.mutate(props.id)}
    >
      {preparePhoto.isIdle && t("photo.prepare")}
      {preparePhoto.isLoading && t("photo.preparing")}
      {preparePhoto.isSuccess && t("photo.prepared")}
      {preparePhoto.isError && t("photo.prepare")}
    </button>
  );
}
