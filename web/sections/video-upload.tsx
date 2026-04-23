import { exec, useFile, useMutation } from "@bgord/ui";
import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { Form } from "../../app/services/video-upload-form";
import { videosRoute } from "../router";

const mimeTypes = ["video/mp4"];

export function VideoUpload() {
  const router = useRouter();

  const video = useFile("video", { mimeTypes, maxSizeBytes: 50_000_000 });
  const title = bg.useTextField(Form.title.field);
  const date = bg.useDateField(Form.date.field);

  const mutation = useMutation({
    perform: () => {
      const form = new FormData();
      form.append("file", video.data as File);
      form.append("title", title.value as string);
      form.append("date", date.value as string);

      return fetch("/api/showcase/video/upload", { method: "POST", body: form, credentials: "include" });
    },
    onSuccess: () => {
      router.invalidate({ filter: (r) => r.id === videosRoute.id, sync: true });
      video.actions.clearFile();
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
              placeholder="Video title"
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
            {...video.label.props}
          >
            <span>Select video</span>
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
            {mutation.isLoading ? "Uploading..." : "Upload"}
          </button>

          {video.isSelected && (
            <button
              className="c-button"
              data-animation="grow-fade-in"
              data-variant="bare"
              disabled={mutation.isLoading}
              onClick={exec([video.actions.clearFile, mutation.reset])}
              type="button"
            >
              Clear
            </button>
          )}
        </div>

        <div data-color="neutral-500" data-fs="xs">
          Select a file up to 10 MB
        </div>

        {video.isSelected && (
          <output data-animation="grow-fade-in" data-color="neutral-300" data-fs="xs">
            Selected file: {video.data.name}
          </output>
        )}

        {mutation.isError && (
          <output data-animation="grow-fade-in" data-color="danger-400" data-fs="xs">
            Error uploading a video
          </output>
        )}
      </form>
    </section>
  );
}
