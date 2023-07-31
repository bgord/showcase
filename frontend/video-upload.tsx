import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";
import { useMutation, useQueryClient } from "react-query";
import prettyBytes from "pretty-bytes-es5";

import * as types from "./types";
import * as api from "./api";
import * as UI from "./ui";

export function VideoUpload() {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const videoTitle = bg.useField<types.VideoType["title"]>("video-title", "");

  const videoDate = bg.useField<types.VideoType["date"]>(
    "video-date",
    bg.DateFormatter.form(new Date())
  );

  const video = bg.useFile("video-file", {
    maxSize: types.VIDEO_MAX_SIZE_IN_BYTES,
  });

  const uploadVideo = useMutation(api.Video.upload, {
    onSuccess: () => {
      queryClient.invalidateQueries("videos");
      notify({ message: "video.upload.success" });
      bg.exec([video.actions.clearFile, videoTitle.clear, videoDate.clear])();
    },
    onError: (error: bg.ServerError) => {
      notify({ message: error.message });
      bg.exec([video.actions.clearFile, videoTitle.clear, videoDate.clear])();
    },
  });

  return (
    <form
      data-display="flex"
      data-gap="24"
      data-my="12"
      data-max-width="100%"
      onSubmit={(event) => {
        event.preventDefault();

        if (uploadVideo.isLoading) return;
        if (!video.isSelected) return;

        const form = new FormData();
        form.append("date", videoDate.value);
        form.append("file", video.data);
        form.append("title", videoTitle.value);

        uploadVideo.mutate(form);
      }}
    >
      <div data-display="flex" data-cross="end" data-width="100%" data-gap="12">
        <input
          {...video.input.props}
          class="c-file-explorer"
          accept={types.VideoMimeTypes.form()}
          type="file"
          onInput={video.actions.selectFile}
          required
          {...video.input.props}
        />

        <label data-cursor="pointer" {...video.label.props}>
          <button
            type="button"
            class="c-button"
            data-variant="secondary"
            data-pointer-events="none"
            disabled={uploadVideo.isLoading || video.isSelected}
          >
            {t("app.video_explorer")}
          </button>
        </label>

        <div data-display="flex" data-direction="column" data-grow="1">
          <label class="c-label" {...videoTitle.label.props}>
            {t("video.title")}
          </label>
          <input
            class="c-input"
            required
            placeholder={t("video.title.placeholder")}
            pattern={`.{1,${types.VIDEO_TITLE_MAX_LENGTH}}`}
            value={videoTitle.value}
            disabled={uploadVideo.isLoading}
            onInput={(event) => videoTitle.set(event.currentTarget.value)}
            {...videoTitle.input.props}
          />
        </div>

        <div data-display="flex" data-direction="column">
          <label class="c-label" {...videoDate.label.props}>
            {t("video.date")}
          </label>
          <input
            class="c-input"
            type="date"
            required
            disabled={uploadVideo.isLoading}
            value={videoDate.value}
            onInput={(event) =>
              videoDate.set(
                bg.DateFormatter.form(event.currentTarget.valueAsDate)
              )
            }
            {...videoDate.input.props}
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
              uploadVideo.isLoading || video.isIdle || videoTitle.unchanged
            }
          >
            {t("app.upload")}
          </button>

          <button
            type="button"
            class="c-button"
            onClick={bg.exec([
              video.actions.clearFile,
              videoDate.clear,
              videoTitle.clear,
            ])}
            disabled={
              uploadVideo.isLoading ||
              (video.isIdle && videoTitle.unchanged && videoDate.unchanged)
            }
            data-variant="bare"
          >
            {t("app.clear")}
          </button>
        </div>
      </div>

      {video.isSelected && (
        <UI.Text
          data-display="flex"
          data-cross="center"
          data-wrap="nowrap"
          data-gap="12"
          data-max-width="100%"
        >
          <Icons.Music1
            height="20"
            {...bg.Rhythm(20).times(1).style.minWidth}
          />
          <div
            data-fw="700"
            data-transform="truncate"
            title={video.data.name}
            data-max-width="100%"
          >
            {video.data.name}
          </div>
          <div data-transform="nowrap">[{prettyBytes(video.data.size)}]</div>
        </UI.Text>
      )}

      {video.isError && (
        <UI.Text>
          <Icons.InfoEmpty height="20" width="20" data-mr="6" />

          {t("video.size.error", {
            size: prettyBytes(types.VIDEO_MAX_SIZE_IN_BYTES),
          })}
        </UI.Text>
      )}
    </form>
  );
}
