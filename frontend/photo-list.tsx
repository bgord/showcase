import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h, Fragment } from "preact";
import { useQuery, useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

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
            style={{ minWidth: "151px" }}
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

            <div data-display="flex" data-gap="24" data-mt="6">
              <bg.OutboundLink data-display="flex" href={`/${photo.name}`}>
                <Icons.OpenNewWindow
                  width="20"
                  height="20"
                  data-color="gray-700"
                />
              </bg.OutboundLink>

              {photo.status !== types.PhotoStatusEnum.published && (
                <PhotoDelete id={photo.id} />
              )}

              {photo.status !== types.PhotoStatusEnum.published && (
                <PhotoEdit {...photo} />
              )}

              <button
                class="c-button"
                data-variant="bare"
                type="button"
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${photo.originalName}`,
                    onSuccess: () =>
                      notify({ message: t("photo.link.copied") }),
                  })
                }
                style={{ border: "none", height: "auto" }}
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              <bg.OutboundLink
                data-display="flex"
                href={`/photo/${photo.id}/download`}
              >
                <Icons.Download width="20" height="20" data-color="gray-700" />
              </bg.OutboundLink>

              {photo.status === types.PhotoStatusEnum.published && (
                <bg.OutboundLink
                  data-display="flex"
                  href={`/showcase#${photo.id}`}
                >
                  <Icons.EyeAlt width="20" height="20" data-color="gray-700" />
                </bg.OutboundLink>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function PhotoPublish(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const publishPhoto = useMutation(api.publishPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.publish.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.publish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={publishPhoto.isLoading}
      >
        {publishPhoto.isIdle && t("photo.publish")}
        {publishPhoto.isLoading && t("photo.publishing")}
        {publishPhoto.isSuccess && t("photo.published")}
        {publishPhoto.isError && t("photo.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("photo.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishPhoto.mutate(props.id);
            }}
          >
            {t("photo.publish")}
          </button>

          <button
            type="button"
            class="c-button"
            data-variant="bare"
            onClick={dialog.disable}
          >
            {t("app.cancel")}
          </button>
        </div>
      </bg.Dialog>
    </>
  );
}

function PhotoUnpublish(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const unpublishPhoto = useMutation(api.unpublishPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.unpublish.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.unpublish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={unpublishPhoto.isLoading}
      >
        {unpublishPhoto.isIdle && t("photo.unpublish")}
        {unpublishPhoto.isLoading && t("photo.unpublishing")}
        {unpublishPhoto.isSuccess && t("photo.unpublished")}
        {unpublishPhoto.isError && t("photo.unpublish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("photo.unpublish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              unpublishPhoto.mutate(props.id);
            }}
          >
            {t("photo.unpublish")}
          </button>

          <button
            type="button"
            class="c-button"
            data-variant="bare"
            onClick={dialog.disable}
          >
            {t("app.cancel")}
          </button>
        </div>
      </bg.Dialog>
    </>
  );
}

function PhotoDelete(props: { id: types.PhotoType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const deletePhoto = useMutation(api.deletePhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.delete.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.delete.error") }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="bare"
        data-display="flex"
        data-main="center"
        data-cross="center"
        onClick={dialog.enable}
        disabled={deletePhoto.isLoading}
        style={{ border: "none", height: "auto" }}
      >
        <Icons.DeleteCircledOutline
          width="20"
          height="20"
          data-color="gray-700"
        />
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("photo.delete.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => deletePhoto.mutate(props.id)}
          >
            {deletePhoto.isIdle && t("photo.delete")}
            {deletePhoto.isLoading && t("photo.deleting")}
            {deletePhoto.isSuccess && t("photo.deleted")}
            {deletePhoto.isError && t("photo.delete")}
          </button>

          <button
            type="button"
            class="c-button"
            data-variant="bare"
            onClick={dialog.disable}
          >
            {t("app.cancel")}
          </button>
        </div>
      </bg.Dialog>
    </>
  );
}

function PhotoEdit(props: types.PhotoType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const photoTitle = bg.useField<types.PhotoType["title"]>(
    "photo-title",
    props.title
  );
  const photoDate = bg.useField<types.PhotoType["date"]>(
    "photo-date",
    props.date
  );
  const photoLocation = bg.useField<types.PhotoType["location"]>(
    "photo-location",
    props.location
  );

  const editPhoto = useMutation(api.editPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.edit.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.edit.error") }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="bare"
        data-display="flex"
        data-main="center"
        data-cross="center"
        onClick={dialog.enable}
        disabled={editPhoto.isLoading}
        style={{ border: "none", height: "auto" }}
      >
        <Icons.EditPencil width="20" height="20" data-color="gray-700" />
      </button>

      <bg.Dialog
        {...dialog}
        data-fs="14"
        data-gap="24"
        data-mt="72"
        data-top="0"
      >
        <form
          data-display="flex"
          data-direction="column"
          data-gap="24"
          onSubmit={(event) => {
            event.preventDefault();

            if (
              props.title === photoTitle.value &&
              props.date === photoDate.value &&
              props.location === photoLocation.value
            ) {
              return;
            }

            editPhoto.mutate({
              id: props.id,
              title: photoTitle.value,
              date: photoDate.value,
              location: photoLocation.value,
            });
          }}
        >
          <div data-display="flex" data-direction="column">
            <label class="c-label" {...photoTitle.label.props}>
              {t("photo.title")}
            </label>
            <input
              class="c-input"
              placeholder={t("photo.title.placeholder")}
              pattern=".{1,128}"
              required
              value={photoTitle.value}
              onInput={(event) => photoTitle.set(event.currentTarget.value)}
              style={{ minWidth: "300px" }}
              {...photoTitle.input.props}
            />
          </div>

          <div data-display="flex" data-direction="column">
            <label class="c-label" {...photoDate.label.props}>
              {t("photo.date")}
            </label>
            <input
              class="c-input"
              type="date"
              required
              value={photoDate.value}
              onInput={(event) =>
                photoDate.set(
                  bg.DateFormatter.form(event.currentTarget.valueAsDate)
                )
              }
              {...photoDate.input.props}
            />
          </div>

          <div data-display="flex" data-direction="column">
            <label class="c-label" {...photoLocation.label.props}>
              {t("photo.location")}
            </label>
            <input
              class="c-input"
              onInput={(event) => photoLocation.set(event.currentTarget.value)}
              pattern=".{1,128}"
              placeholder={t("photo.location.placeholder")}
              required
              type="text"
              value={photoLocation.value}
              {...photoLocation.input.props}
            />
          </div>

          <div data-display="flex" data-gap="24" data-mx="auto">
            <button
              type="submit"
              class="c-button"
              data-variant="primary"
              disabled={editPhoto.isLoading}
            >
              {editPhoto.isIdle && t("photo.edit")}
              {editPhoto.isLoading && t("photo.editing")}
              {editPhoto.isSuccess && t("photo.edited")}
              {editPhoto.isError && t("photo.edit")}
            </button>

            <button
              type="button"
              class="c-button"
              data-variant="bare"
              onClick={dialog.disable}
            >
              {t("app.cancel")}
            </button>
          </div>
        </form>
      </bg.Dialog>
    </>
  );
}
