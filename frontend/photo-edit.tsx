import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useMutation, useQueryClient } from "react-query";

import * as types from "./types";
import * as api from "./api";

export function PhotoEdit(props: types.PhotoType) {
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

  const editPhoto = useMutation(api.Photo.edit, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: "photo.edit.success" });
      queryClient.invalidateQueries(api.keys.allPhotos);
    },
    onError: (error: bg.ServerError) => notify({ message: error.message }),
  });

  return (
    <>
      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("photo.edit")}
        onClick={dialog.enable}
        disabled={editPhoto.isLoading}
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
              value={photoTitle.value}
              onInput={photoTitle.handleChange}
              {...bg.Form.pattern(types.PhotoTitleValidations)}
              {...photoTitle.input.props}
              {...bg.Rhythm().times(25).style.minWidth}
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
              placeholder={t("photo.location.placeholder")}
              onInput={photoLocation.handleChange}
              value={photoLocation.value}
              {...bg.Form.pattern(types.PhotoLocationValidations)}
              {...photoLocation.input.props}
            />
          </div>

          <div data-display="flex" data-gap="24" data-mx="auto">
            <button
              type="submit"
              class="c-button"
              data-variant="primary"
              disabled={
                editPhoto.isLoading ||
                (photoLocation.unchanged &&
                  photoDate.unchanged &&
                  photoTitle.unchanged)
              }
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
