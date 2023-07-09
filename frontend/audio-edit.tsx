import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function AudioEdit(props: types.AudioType) {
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
