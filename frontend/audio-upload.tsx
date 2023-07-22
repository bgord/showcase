import { h } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";
import prettyBytes from "pretty-bytes-es5";

import * as types from "./types";
import * as api from "./api";

export function AudioUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const audioTitle = bg.useField<types.AudioType["title"]>("audio-title", "");

  const audioDate = bg.useField<types.AudioType["date"]>(
    "audio-date",
    bg.DateFormatter.form(new Date())
  );

  const audio = bg.useFile("audio-file", {
    maxSize: types.AUDIO_MAX_SIZE_IN_BYTES,
  });

  const uploadAudio = useMutation(api.Audio.upload, {
    onSuccess: () => {
      queryClient.invalidateQueries("audios");
      notify({ message: "audio.upload.success" });
      bg.exec([audio.actions.clearFile, audioTitle.clear, audioDate.clear])();
    },
    onError: (error: bg.ServerError) => {
      notify({ message: error.message });
      bg.exec([audio.actions.clearFile, audioTitle.clear, audioDate.clear])();
    },
  });

  return (
    <form
      data-display="flex"
      data-cross="end"
      data-mt="24"
      data-gap="12"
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
        {...audio.input.props}
        class="c-file-explorer"
        accept={types.AudioMimeTypes.form()}
        type="file"
        onInput={audio.actions.selectFile}
        required
      />

      <label {...audio.label.props} data-cursor="pointer">
        <button
          type="button"
          class="c-button"
          data-variant="secondary"
          data-pointer-events="none"
          disabled={
            uploadAudio.isLoading || audio.state === bg.UseFileState.selected
          }
          {...bg.Rhythm().times(10).style.minWidth}
        >
          {t("app.audio_explorer")}
        </button>
      </label>

      <div data-display="flex" data-direction="column" data-grow="1">
        <label class="c-label" {...audioTitle.label.props}>
          {t("audio.title")}
        </label>
        <input
          class="c-input"
          required
          placeholder={t("audio.title.placeholder")}
          pattern={`.{1,${types.AUDIO_TITLE_MAX_LENGTH}}`}
          value={audioTitle.value}
          disabled={uploadAudio.isLoading}
          onInput={(event) => audioTitle.set(event.currentTarget.value)}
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
          disabled={uploadAudio.isLoading}
          value={audioDate.value}
          onInput={(event) =>
            audioDate.set(
              bg.DateFormatter.form(event.currentTarget.valueAsDate)
            )
          }
          {...audioDate.input.props}
        />
      </div>

      <button
        type="submit"
        class="c-button"
        data-variant="primary"
        disabled={
          uploadAudio.isLoading ||
          audio.state === bg.UseFileState.idle ||
          audioTitle.unchanged
        }
      >
        {t("app.upload")}
      </button>

      <button
        type="button"
        class="c-button"
        onClick={bg.exec([
          audio.actions.clearFile,
          audioDate.clear,
          audioTitle.clear,
        ])}
        disabled={
          uploadAudio.isLoading ||
          (audio.state === bg.UseFileState.idle &&
            audioTitle.unchanged &&
            audioDate.unchanged)
        }
        data-variant="bare"
      >
        {t("app.clear")}
      </button>

      {audio.state === bg.UseFileState.selected && (
        <div
          data-display="flex"
          data-fs="12"
          data-color="gray-600"
          data-fw="700"
          data-mb="6"
          data-gap="12"
        >
          <div class="c-label">audio selected:</div>
          <div>{audio.data.name}</div>
          <div data-fw="500">[{prettyBytes(audio.data.size)}]</div>
        </div>
      )}

      {audio.state === "error" && (
        <div data-self="end" data-mb="6" data-fs="14">
          {t("audio.size.error", {
            size: prettyBytes(types.AUDIO_MAX_SIZE_IN_BYTES),
          })}
        </div>
      )}
    </form>
  );
}
