import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";
import { useMutation, useQueryClient } from "react-query";
import prettyBytes from "pretty-bytes-es5";

import * as types from "./types";
import * as api from "./api";
import * as UI from "./ui";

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
      data-gap="24"
      data-mt="24"
      data-max-width="100%"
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
      <div
        data-display="flex"
        data-cross="end"
        data-width="100%"
        data-gap="12"
        data-md-px="6"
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

        <div
          data-display="flex"
          data-wrap="nowrap"
          data-gap="12"
          data-ml="auto"
        >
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
        </div>
      </div>

      {audio.state === bg.UseFileState.selected && (
        <UI.Text
          data-display="flex"
          data-cross="center"
          data-wrap="nowrap"
          data-gap="12"
          data-md-px="6"
          data-max-width="100%"
        >
          <Icons.Music1
            height="20"
            {...bg.Rhythm(20).times(1).style.minWidth}
          />
          <div
            data-fw="700"
            data-transform="truncate"
            title={audio.data.name}
            data-max-width="100%"
          >
            {audio.data.name}
          </div>
          <div data-transform="nowrap">[{prettyBytes(audio.data.size)}]</div>
        </UI.Text>
      )}

      {audio.state === "error" && (
        <UI.Text>
          <Icons.InfoEmpty height="20" width="20" data-mr="6" />

          {t("audio.size.error", {
            size: prettyBytes(types.AUDIO_MAX_SIZE_IN_BYTES),
          })}
        </UI.Text>
      )}
    </form>
  );
}
