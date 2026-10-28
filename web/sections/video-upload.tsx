import * as bg from "@bgord/ui";
import { exec, useFile, useMutation } from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/video-upload-form";
import { ButtonClear } from "../components/button-clear";
import { ErrorText } from "../components/error-text";
import { videosRoute } from "../router";

const mimeTypes = ["video/mp4"];

export function VideoUpload() {
  const t = bg.useTranslations();
  const router = useRouter();

  const video = useFile("video", { mimeTypes, maxSizeBytes: 50 * 1024 * 1024 });
  const title = bg.useTextField(Form.title.field);
  const date = bg.useDateField(Form.date.field);

  const mutation = useMutation({
    perform: async () => {
      const form = new FormData();
      if (video.data) form.append("file", video.data);
      form.append("title", title.value ?? "");
      form.append("date", date.value ?? "");

      return fetch("/api/showcase/video/upload", { method: "POST", body: form, credentials: "include" });
    },
    onSuccess: async () => {
      await router.invalidate({ filter: (r) => r.id === videosRoute.id, sync: true });
      video.actions.clearFile();
      title.clear();
      date.clear();
    },
  });

  return (
    <section data-gap="5" data-stack="y">
      <form data-gap="5" data-stack="y" encType="multipart/form-data" onSubmit={mutation.handleSubmit}>
        <div data-gap="5" data-stack="x">
          <div data-stack="y">
            <label className="c-label" {...title.label.props}>
              {t("video.title")}
            </label>
            <input
              className="c-input"
              placeholder={t("video.title.placeholder")}
              required
              {...bg.Form.input(Form.title.pattern)}
              {...title.input.props}
            />
          </div>

          <div data-stack="y">
            <label className="c-label" {...date.label.props}>
              {t("video.date")}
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
            {...video.label.props}
          >
            <span>{t("video.select")} </span>
            <input
              className="c-visually-hidden"
              disabled={video.isSelected}
              onChange={video.actions.selectFile}
              required
              type="file"
              {...video.input.props}
            />
          </label>

          <button
            className="c-button"
            data-variant="primary"
            disabled={!video.isSelected || mutation.isLoading}
            type="submit"
          >
            {mutation.isLoading ? t("video.loading") : t("video.upload")}
          </button>

          {video.isSelected && (
            <ButtonClear
              disabled={mutation.isLoading}
              onClick={exec([video.actions.clearFile, mutation.reset])}
            />
          )}
        </div>

        <div data-color="neutral-500" data-fs="xs">
          {t("video.description")}
        </div>

        {video.isSelected && (
          <output data-animation="grow-fade-in" data-color="neutral-300" data-fs="xs">
            {t("video.selected", { name: video.data.name })}
          </output>
        )}

        {mutation.isError && <ErrorText>{t("video.error")}</ErrorText>}
      </form>
    </section>
  );
}
