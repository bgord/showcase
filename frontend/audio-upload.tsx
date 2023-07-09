import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";
import { AudioMimeTypes } from "../value-objects/audio-mime-types";
import prettyBytes from "pretty-bytes-es5";

import * as types from "./types";
import * as api from "./api";
import { AUDIO_MAX_SIZE_IN_BYTES } from "../value-objects/audio-max-size-in-bytes";

export function AudioUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const audioTitle = bg.useField<types.AudioType["title"]>("audio-title", "");

  const audioDate = bg.useField<types.AudioType["date"]>(
    "audio-date",
    bg.DateFormatter.form(new Date())
  );

  const audio = bg.useFile({ maxSize: AUDIO_MAX_SIZE_IN_BYTES });

  const uploadAudio = useMutation(api.Audio.upload, {
    onSuccess: () => {
      queryClient.invalidateQueries("audios");
      notify({ message: t("audio.upload.success") });
      audio.actions.clearFile();
      audioTitle.clear();
      audioDate.clear();
    },
    onError: () => {
      notify({ message: t("audio.upload.error") });
      audio.actions.clearFile();
      audioTitle.clear();
      audioDate.clear();
    },
  });

  return (
    <form
      data-display="flex"
      data-cross="end"
      data-gap="24"
      onSubmit={(event) => {
        event.preventDefault();

        if (uploadAudio.isLoading) return;
        if (audio.state !== bg.UseFileState.selected) return;

        const form = new FormData();
        form.append("date", audioDate.value);
        form.append("file", audio.data);
        form.append("title", audioTitle.value);

        uploadAudio.mutate(form);
      }}
    >
      <input
        id="audio"
        name="audio"
        accept={AudioMimeTypes.form()}
        type="file"
        onInput={audio.actions.selectFile}
        data-overflow="hidden"
        data-position="absolute"
        data-z="-1"
        required
        style={{ width: "0.1px", height: "0.1px", opacity: "0" }}
      />

      <label htmlFor="audio" data-cursor="pointer">
        <button
          type="button"
          class="c-button"
          data-variant="secondary"
          data-pointer-events="none"
          style={bg.Rhythm.base().times(13).minWidth}
        >
          {t("app.audio_explorer")}
        </button>
      </label>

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
          style={bg.Rhythm.base().times(25).minWidth}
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

      {audio.state === bg.UseFileState.selected && (
        <>
          <div
            data-display="flex"
            data-direction="column"
            data-fs="12"
            data-mb="6"
          >
            {audio.data.name}
          </div>

          <button
            type="submit"
            class="c-button"
            data-variant="primary"
            disabled={uploadAudio.isLoading}
          >
            {t("app.upload")}
          </button>

          <button
            type="button"
            class="c-button"
            onClick={() =>
              bg.exec([
                audio.actions.clearFile,
                audioDate.clear,
                audioTitle.clear,
              ])
            }
            disabled={uploadAudio.isLoading}
            data-variant="bare"
          >
            {t("app.clear")}
          </button>
        </>
      )}

      {audio.state === "error" && (
        <div data-self="end" data-mb="6" data-fs="14">
          Select a file up to {prettyBytes(AUDIO_MAX_SIZE_IN_BYTES)}
        </div>
      )}
    </form>
  );
}
