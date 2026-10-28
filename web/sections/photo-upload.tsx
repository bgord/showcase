import * as bg from "@bgord/ui";
import { exec, useFile, useMutation } from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/photo-upload-form";
import * as Components from "../components";
import { photosRoute } from "../router";

const mimeTypes = ["image/png", "image/jpeg", "image/webp"];

export function PhotoUpload() {
  const t = bg.useTranslations();
  const router = useRouter();

  const photo = useFile("photo", { mimeTypes, maxSizeBytes: 10 * 1024 * 1024 });
  const title = bg.useTextField(Form.title.field);
  const location = bg.useTextField(Form.location.field);
  const date = bg.useDateField(Form.date.field);

  const mutation = useMutation({
    perform: async () => {
      const form = new FormData();
      if (photo.data) form.append("file", photo.data);
      form.append("title", title.value ?? "");
      form.append("location", location.value ?? "");
      form.append("date", date.value ?? "");

      return fetch("/api/showcase/photo/upload", { method: "POST", body: form, credentials: "include" });
    },
    onSuccess: async () => {
      await router.invalidate({ filter: (r) => r.id === photosRoute.id, sync: true });
      photo.actions.clearFile();
      title.clear();
      location.clear();
      date.clear();
    },
  });

  return (
    <section data-gap="5" data-stack="y">
      <form data-gap="5" data-stack="y" encType="multipart/form-data" onSubmit={mutation.handleSubmit}>
        <div data-gap="5" data-stack="x">
          <div data-stack="y">
            <label className="c-label" {...title.label.props}>
              {t("photo.title")}
            </label>
            <input
              className="c-input"
              placeholder={t("photo.title.placeholder")}
              required
              {...bg.Form.input(Form.title.pattern)}
              {...title.input.props}
            />
          </div>

          <div data-stack="y">
            <label className="c-label" {...location.label.props}>
              {t("photo.location")}
            </label>
            <input
              className="c-input"
              placeholder={t("photo.location.placeholder")}
              required
              {...bg.Form.input(Form.location.pattern)}
              {...location.input.props}
            />
          </div>

          <div data-stack="y">
            <label className="c-label" {...date.label.props}>
              {t("photo.date")}
            </label>
            <input
              className="c-input"
              enterKeyHint="next"
              required
              type="date"
              {...Form.date.pattern}
              {...date.input.props}
            />
          </div>
        </div>

        <div data-gap="3" data-stack="x">
          <label
            className="c-button"
            data-cross="center"
            data-disp="flex"
            data-main="center"
            data-variant="secondary"
            {...photo.label.props}
          >
            <span>{t("photo.select")} </span>
            <input
              className="c-visually-hidden"
              disabled={photo.isSelected}
              onChange={photo.actions.selectFile}
              required
              type="file"
              {...photo.input.props}
            />
          </label>

          <button
            className="c-button"
            data-variant="primary"
            disabled={!photo.isSelected || mutation.isLoading}
            type="submit"
          >
            {mutation.isLoading ? t("photo.loading") : t("photo.upload")}
          </button>

          {photo.isSelected && (
            <Components.ButtonClear
              disabled={mutation.isLoading}
              onClick={exec([photo.actions.clearFile, mutation.reset])}
            />
          )}
        </div>

        <div data-color="neutral-500" data-fs="xs">
          {t("photo.description")}
        </div>

        {photo.isSelected && (
          <output data-animation="grow-fade-in" data-color="neutral-300" data-fs="xs">
            {t("photo.selected", { name: photo.data.name })}
          </output>
        )}

        {mutation.isError && (
          <output data-animation="grow-fade-in" data-color="danger-400" data-fs="xs">
            {t("photo.error")}
          </output>
        )}
      </form>
    </section>
  );
}
