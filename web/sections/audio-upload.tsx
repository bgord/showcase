import { exec, useFile, useMutation } from "@bgord/ui";
import * as Components from "../components";
import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/audio-upload-form";
import { audiosRoute } from "../router";

const mimeTypes = ["audio/x-wav"];

export function AudioUpload() {
  const t = bg.useTranslations();
  const router = useRouter();

  const audio = useFile("audio", { mimeTypes, maxSizeBytes: 50_000_000 });
  const title = bg.useTextField(Form.title.field);
  const date = bg.useDateField(Form.date.field);

  const mutation = useMutation({
    perform: () => {
      const form = new FormData();
      form.append("file", audio.data as File);
      form.append("title", title.value as string);
      form.append("date", date.value as string);

      return fetch("/api/showcase/audio/upload", { method: "POST", body: form, credentials: "include" });
    },
    onSuccess: () => {
      router.invalidate({ filter: (r) => r.id === audiosRoute.id, sync: true });
      audio.actions.clearFile();
      title.clear();
      date.clear();
    },
  });

  return (
    <section data-gap="5" data-stack="y">
      <form data-gap="5" data-stack="y" encType="multipart/form-data" onSubmit={mutation.handleSubmit}>
        <div data-stack="x" data-gap="5">
          <div data-stack="y">
            <label className="c-label" {...title.label.props}>
              {t("audio.title")}
            </label>
            <input
              className="c-input"
              placeholder={t("audio.title.placeholder")}
              required
              {...bg.Form.input(Form.title.pattern)}
              {...title.input.props}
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
            {...audio.label.props}
          >
            <span>{t("audio.select")} </span>
            <input
              className="c-visually-hidden"
              disabled={audio.isSelected}
              onChange={audio.actions.selectFile}
              required
              type="file"
              {...audio.input.props}
            />
          </label>

          <button
            className="c-button"
            data-variant="primary"
            disabled={!audio.isSelected || mutation.isLoading}
            type="submit"
          >
            {mutation.isLoading ? t("audio.loading") : t("audio.upload")}
          </button>

          {audio.isSelected && (
            <Components.ButtonClear
              disabled={mutation.isLoading}
              onClick={exec([audio.actions.clearFile, mutation.reset])}
            />
          )}
        </div>

        <div data-color="neutral-500" data-fs="xs">
          {t("audio.description")}
        </div>

        {audio.isSelected && (
          <output data-animation="grow-fade-in" data-color="neutral-300" data-fs="xs">
            {t("audio.selected", { name: audio.data.name })}
          </output>
        )}

        {mutation.isError && (
          <output data-animation="grow-fade-in" data-color="danger-400" data-fs="xs">
            {t("audio.error")}
          </output>
        )}
      </form>
    </section>
  );
}
