import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import prettyBytes from "pretty-bytes-es5";
import { h, Fragment } from "preact";
import { useQuery, useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";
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

            <div data-display="flex" data-gap="24" data-mt="6">
              {audio.status !== types.AudioStatusEnum.published && (
                <AudioDelete id={audio.id} />
              )}

              {audio.status !== types.AudioStatusEnum.published && (
                <AudioEdit {...audio} />
              )}

              <button
                class="c-button"
                data-variant="bare"
                type="button"
                onClick={() =>
                  bg.copyToClipboard({
                    text: `${window.location.origin}/${audio.name}`,
                    onSuccess: () => {
                      notify({ message: t("audio.link.copied") });
                    },
                  })
                }
                style={{ border: "none", height: "auto" }}
              >
                <Icons.Copy width="20" height="20" data-color="gray-700" />
              </button>

              <bg.OutboundLink data-display="flex" href={`/${audio.name}`}>
                <Icons.Download width="20" height="20" data-color="gray-700" />
              </bg.OutboundLink>

              {audio.status === types.AudioStatusEnum.published && (
                <bg.OutboundLink
                  data-display="flex"
                  href={`/showcase#${audio.id}`}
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

function AudioPublish(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const publishAudio = useMutation(api.publishAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.publish.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.publish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={publishAudio.isLoading}
      >
        {publishAudio.isIdle && t("audio.publish")}
        {publishAudio.isLoading && t("audio.publishing")}
        {publishAudio.isSuccess && t("audio.published")}
        {publishAudio.isError && t("audio.publish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("audio.publish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              publishAudio.mutate(props.id);
            }}
          >
            {t("audio.publish")}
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

function AudioUnpublish(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const unpublishAudio = useMutation(api.unpublishAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.unpublish.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.unpublish.error") }),
  });

  return (
    <>
      <button
        class="c-button"
        data-variant="bare"
        type="button"
        onClick={dialog.enable}
        disabled={unpublishAudio.isLoading}
      >
        {unpublishAudio.isIdle && t("audio.unpublish")}
        {unpublishAudio.isLoading && t("audio.unpublishing")}
        {unpublishAudio.isSuccess && t("audio.unpublished")}
        {unpublishAudio.isError && t("audio.unpublish")}
      </button>

      <bg.Dialog
        {...dialog}
        data-gap="24"
        data-fs="14"
        data-mt="72"
        data-top="0"
      >
        <div data-transform="upper-first">{t("audio.unpublish.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => {
              dialog.disable();
              unpublishAudio.mutate(props.id);
            }}
          >
            {t("audio.unpublish")}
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

function AudioDelete(props: { id: types.AudioType["id"] }) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const deleteAudio = useMutation(api.deleteAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.delete.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.delete.error") }),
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
        disabled={deleteAudio.isLoading}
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
        <div data-transform="upper-first">{t("audio.delete.confirm")}</div>

        <div data-display="flex" data-gap="48" data-mx="auto">
          <button
            type="button"
            class="c-button"
            data-variant="primary"
            onClick={() => deleteAudio.mutate(props.id)}
          >
            {deleteAudio.isIdle && t("audio.delete")}
            {deleteAudio.isLoading && t("audio.deleting")}
            {deleteAudio.isSuccess && t("audio.deleted")}
            {deleteAudio.isError && t("audio.delete")}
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

function AudioEdit(props: types.AudioType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const audioTitle = bg.useField<types.AudioType["title"]>(
    "audio-title",
    props.title
  );
  const audioDate = bg.useField<types.AudioType["date"]>(
    "audio-date",
    props.date
  );

  const editAudio = useMutation(api.editAudio, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("audio.edit.success") });
      queryClient.invalidateQueries("audios");
    },
    onError: () => notify({ message: t("audio.edit.error") }),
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
        disabled={editAudio.isLoading}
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
              props.title === audioTitle.value &&
              props.date === audioDate.value
            ) {
              return;
            }

            editAudio.mutate({
              id: props.id,
              title: audioTitle.value,
              date: audioDate.value,
            });
          }}
        >
          <div data-display="flex" data-direction="column">
            <label class="c-label" {...audioTitle.label.props}>
              {t("audio.title")}
            </label>
            <input
              class="c-input"
              placeholder={t("audio.title.placeholder")}
              pattern=".{1,128}"
              required
              value={audioTitle.value}
              onInput={(event) => audioTitle.set(event.currentTarget.value)}
              style={{ minWidth: "300px" }}
              {...audioTitle.input.props}
            />
          </div>

          <div data-display="flex" data-direction="column">
            <label class="c-label" {...audioDate.label.props}>
              {t("audio.date")}
            </label>
            <input
              class="c-input"
              type="date"
              required
              value={audioDate.value}
              onInput={(event) =>
                audioDate.set(
                  bg.DateFormatter.form(event.currentTarget.valueAsDate)
                )
              }
              {...audioDate.input.props}
            />
          </div>

          <div data-display="flex" data-gap="24" data-mx="auto">
            <button
              type="submit"
              class="c-button"
              data-variant="primary"
              disabled={editAudio.isLoading}
            >
              {editAudio.isIdle && t("audio.edit")}
              {editAudio.isLoading && t("audio.editing")}
              {editAudio.isSuccess && t("audio.edited")}
              {editAudio.isError && t("audio.edit")}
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
