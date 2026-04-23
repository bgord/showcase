import * as bg from "@bgord/ui";
import { videosRoute } from "../router";

export function VideoList() {
  const { videos } = videosRoute.useLoaderData();

  return (
    <ul data-stack="y" data-gap="5">
      {videos.map((video) => (
        <li
          data-stack="x"
          data-gap="5"
          key={video.id}
          data-bc="neutral-700"
          data-bw="hairline"
          data-bs="solid"
          data-p="3"
        >
          <video
            controls
            src={`/api/ingest?key=${encodeURIComponent(video.key)}`}
            {...bg.Rhythm().times(12).style.square}
          />

          <div data-stack="y" data-gap="2">
            <div>{video.title}</div>
            <div data-fs="xs" data-color="neutral-400">
              {video.date}
            </div>

            <div className="c-badge" data-variant="primary" data-mt="auto" data-mb="1">
              {video.resource.status}
            </div>
          </div>

          <div data-stack="y" data-ml="auto" data-main="between">
            <div data-stack="x" data-gap="3">
              {video.resource.status === "draft" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Publish
                </button>
              )}
              {video.resource.status === "draft" && (
                <button className="c-button" data-variant="bare" type="button">
                  Schedule
                </button>
              )}
              {video.resource.status === "published" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Unpublish
                </button>
              )}
              {video.resource.status === "scheduled" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Cancel
                </button>
              )}
            </div>

            <div data-fs="xs" data-color="neutral-500" suppressHydrationWarning data-ml="auto">
              Updated at {new Date(video.resource.updatedAt).toDateString()}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
