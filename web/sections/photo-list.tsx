import * as bg from "@bgord/ui";
import { photosRoute } from "../router";

export function PhotoList() {
  const { photos } = photosRoute.useLoaderData();

  return (
    <ul data-stack="y" data-gap="5">
      {photos.map((photo) => (
        <li
          data-stack="x"
          data-gap="5"
          key={photo.id}
          data-bc="neutral-700"
          data-bw="hairline"
          data-bs="solid"
          data-p="3"
        >
          <img
            alt=""
            data-bc="neutral-700"
            data-bs="solid"
            data-bw="thin"
            data-object-fit="cover"
            fetchPriority="high"
            src={`/api/showcase/get?key=${encodeURIComponent(photo.thumbnailKey)}`}
            {...bg.Rhythm().times(12).style.square}
          />

          <div data-stack="y" data-gap="2">
            <div>{photo.title}</div>
            <div data-fs="sm" data-color="neutral-300">
              {photo.location}
            </div>
            <div data-fs="xs" data-color="neutral-400">
              {photo.date}
            </div>

            <div className="c-badge" data-variant="primary" data-mt="6">
              {photo.resource.status}
            </div>
          </div>

          <div data-stack="y" data-ml="auto" data-main="between">
            <div data-stack="x" data-gap="3">
              {photo.resource.status === "draft" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Publish
                </button>
              )}
              {photo.resource.status === "draft" && (
                <button className="c-button" data-variant="bare" type="button">
                  Schedule
                </button>
              )}
              {photo.resource.status === "published" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Unpublish
                </button>
              )}
              {photo.resource.status === "scheduled" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Cancel
                </button>
              )}
            </div>

            <div data-fs="xs" data-color="neutral-500" suppressHydrationWarning data-ml="auto">
              Updated at {new Date(photo.resource.updatedAt).toDateString()}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
