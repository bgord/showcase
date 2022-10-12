import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";
import * as bg from "@bgord/frontend";
import { MusicMimeTypes } from "../value-objects/music-mime-types";

import * as types from "./types";
import * as api from "./api";
import { MUSIC_MAX_SIZE_IN_BYTES } from "../value-objects/music-max-size-in-bytes";

export function MusicUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const title = bg.useField<types.MusicType["title"]>("");
  const date = bg.useField<types.MusicType["date"]>(
    bg.DateFormatter.form(new Date())
  );

  const music = bg.useFile({ maxSize: MUSIC_MAX_SIZE_IN_BYTES });

  const uploadMusic = useMutation(api.uploadMusic, {
    onSuccess: () => {
      queryClient.invalidateQueries("music");
      notify({ message: t("music.upload.success") });
      music.actions.clearFile();
      title.clear();
      date.clear();
    },
    onError: () => {
      notify({ message: t("music.upload.error") });
      music.actions.clearFile();
      title.clear();
      date.clear();
    },
  });

  return (
    <form
      data-display="flex"
      data-cross="end"
      data-gap="24"
      onSubmit={(event) => {
        event.preventDefault();

        if (uploadMusic.isLoading) return;
        if (music.state !== bg.UseFileState.selected) return;

        const form = new FormData();
        form.append("date", date.value);
        form.append("file", music.data);
        form.append("title", title.value);

        uploadMusic.mutate(form);
      }}
    >
      <input
        id="music"
        name="music"
        accept={MusicMimeTypes.form()}
        type="file"
        onInput={music.actions.selectFile}
        data-overflow="hidden"
        data-position="absolute"
        data-z="-1"
        required
        style={{ width: "0.1px", height: "0.1px", opacity: "0" }}
      />

      <label htmlFor="music" data-cursor="pointer">
        <button
          type="button"
          class="c-button"
          data-variant="secondary"
          data-pointer-events="none"
          style={{ minWidth: "151px" }}
        >
          {t("app.music_explorer")}
        </button>
      </label>

      <div data-display="flex" data-direction="column">
        <label class="c-label" htmlFor="music-title">
          {t("music.title")}
        </label>
        <input
          id="music-title"
          name="music-title"
          class="c-input"
          placeholder={t("music.title.placeholder")}
          pattern=".{1,128}"
          required
          value={title.value}
          onInput={(event) => title.set(event.currentTarget.value)}
          style={{ minWidth: "300px" }}
        />
      </div>

      <div data-display="flex" data-direction="column">
        <label class="c-label" htmlFor="music-date">
          {t("music.date")}
        </label>
        <input
          id="music-date"
          name="music-date"
          class="c-input"
          type="date"
          required
          value={date.value}
          onInput={(event) =>
            date.set(bg.DateFormatter.form(event.currentTarget.valueAsDate))
          }
        />
      </div>

      {music.state === bg.UseFileState.selected && (
        <>
          <div data-display="flex" data-direction="column" data-fs="12">
            {music.data.name}
          </div>

          <button
            type="submit"
            class="c-button"
            data-variant="primary"
            disabled={uploadMusic.isLoading}
          >
            {t("app.upload")}
          </button>

          <button
            type="button"
            class="c-button"
            onClick={() => {
              music.actions.clearFile();
              date.clear();
              title.clear();
            }}
            disabled={uploadMusic.isLoading}
            data-variant="bare"
          >
            {t("app.clear")}
          </button>
        </>
      )}
    </form>
  );
}
