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

  const editAudio = useMutation(api.Audio.edit, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "audio.edit.success" });
      queryClient.invalidateQueries(api.keys.allAudios);
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        onClick={dialog.enable}
        disabled={editAudio.isLoading}
        title={t("audio.edit")}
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
              required
              placeholder={t("audio.title.placeholder")}
              pattern={`.{1,${types.AUDIO_TITLE_MAX_LENGTH}}`}
              value={audioTitle.value}
              onInput={(event) => audioTitle.set(event.currentTarget.value)}
              {...audioTitle.input.props}
              {...bg.Rhythm().times(25).style.minWidth}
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
              disabled={
                editAudio.isLoading ||
                (audioTitle.unchanged && audioDate.unchanged)
              }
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
