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

  const editPhoto = useMutation(api.editPhoto, {
    onSuccess: () => {
      dialog.disable();
      notify({ message: t("photo.edit.success") });
      queryClient.invalidateQueries("photos");
    },
    onError: () => notify({ message: t("photo.edit.error") }),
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
        disabled={editPhoto.isLoading}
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
              props.title === photoTitle.value &&
              props.date === photoDate.value &&
              props.location === photoLocation.value
            ) {
              return;
            }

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
              pattern=".{1,128}"
              required
              value={photoTitle.value}
              onInput={(event) => photoTitle.set(event.currentTarget.value)}
              style={{ minWidth: "300px" }}
              {...photoTitle.input.props}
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
              onInput={(event) => photoLocation.set(event.currentTarget.value)}
              pattern=".{1,128}"
              placeholder={t("photo.location.placeholder")}
              required
              type="text"
              value={photoLocation.value}
              {...photoLocation.input.props}
            />
          </div>

          <div data-display="flex" data-gap="24" data-mx="auto">
            <button
              type="submit"
              class="c-button"
              data-variant="primary"
              disabled={editPhoto.isLoading}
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
