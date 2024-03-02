import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function VideoEdit(props: types.VideoType) {
  const t = bg.useTranslations();
  const notify = bg.useToastTrigger();
  const queryClient = useQueryClient();

  const dialog = bg.useToggle();

  const videoTitle = bg.useField<types.VideoType["title"]>(
    "video-title",
    props.title
  );
  const videoDate = bg.useField<types.VideoType["date"]>(
    "video-date",
    props.date
  );

  const editVideo = useMutation(api.Video.edit, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "video.edit.success" });
      queryClient.invalidateQueries(api.keys.allVideos);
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
        disabled={editVideo.isLoading}
        title={t("video.edit")}
        {...dialog.props.controller}
      >
        <Icons.EditPencil width="20" height="20" data-color="gray-700" />
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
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

            editVideo.mutate({
              id: props.id,
              title: videoTitle.value,
              date: videoDate.value,
            });
          }}
        >
          <div data-display="flex" data-direction="column">
            <label class="c-label" {...videoTitle.label.props}>
              {t("video.title")}
            </label>
            <input
              class="c-input"
              placeholder={t("video.title.placeholder")}
              value={videoTitle.value}
              onInput={videoTitle.handleChange}
              {...bg.Form.pattern(types.VideoTitleValidations)}
              {...videoTitle.input.props}
              {...bg.Rhythm().times(25).style.minWidth}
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
              value={videoDate.value}
              onInput={(event) =>
                videoDate.set(
                  bg.DateFormatter.form(event.currentTarget.valueAsDate)
                )
              }
              {...videoDate.input.props}
            />
          </div>

          <div data-display="flex" data-gap="24" data-mx="auto">
            <button
              type="submit"
              class="c-button"
              data-variant="primary"
              disabled={
                editVideo.isLoading ||
                (videoTitle.unchanged && videoDate.unchanged)
              }
            >
              {editVideo.isIdle && t("video.edit")}
              {editVideo.isLoading && t("video.editing")}
              {editVideo.isSuccess && t("video.edited")}
              {editVideo.isError && t("video.edit")}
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
