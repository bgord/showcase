import { exec, useFile, useMutation } from "@bgord/ui";
import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/audio-upload-form";
import { audiosRoute } from "../router";

const mimeTypes = ["audio/x-wav"];

export function AudioUpload() {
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

      return fetch("/api/showcase/upload/upload", { method: "POST", body: form, credentials: "include" });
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
              Title
            </label>
            <input
              className="c-input"
              placeholder="Audio title"
              required
              {...bg.Form.input(Form.title.pattern)}
              {...title.input.props}
            />
          </div>

          <div data-stack="y">
            <label className="c-label" {...date.label.props}>
              Date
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
            <span>Select audio</span>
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
            {mutation.isLoading ? "Uploading..." : "Upload"}
          </button>

          {audio.isSelected && (
            <button
              className="c-button"
              data-animation="grow-fade-in"
              data-variant="bare"
              disabled={mutation.isLoading}
              onClick={exec([audio.actions.clearFile, mutation.reset])}
              type="button"
            >
              Clear
            </button>
          )}
        </div>

        <div data-color="neutral-500" data-fs="xs">
          Select a file up to 50 MB
        </div>

        {audio.isSelected && (
          <output data-animation="grow-fade-in" data-color="neutral-300" data-fs="xs">
            Selected file: {audio.data.name}
          </output>
        )}

        {mutation.isError && (
          <output data-animation="grow-fade-in" data-color="danger-400" data-fs="xs">
            Error uploading an audio
          </output>
        )}
      </form>
    </section>
  );
}
