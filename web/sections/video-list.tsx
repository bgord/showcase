import * as bg from "@bgord/ui";
import * as Components from "../components";
import { videosRoute } from "../router";
import { Resource } from "../sections/resource";

export function VideoList() {
  const t = bg.useTranslations();
  const { videos } = videosRoute.useLoaderData();

  return (
    <>
      {videos.length === 0 && <Components.Empty data-mx="auto">{t("videos.empty")}</Components.Empty>}
      <ul data-gap="5" data-stack="y">
        {videos.map((video) => (
          <li
            data-bc="neutral-700"
            data-bs="solid"
            data-bw="hairline"
            data-gap="5"
            data-p="3"
            data-stack="x"
            key={video.id}
          >
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
              controls
              src={`/api/ingest?key=${encodeURIComponent(video.key)}`}
              {...bg.Rhythm().times(12).style.square}
            />

            <div data-gap="2" data-stack="y">
              <div>{video.title}</div>
              <div data-color="neutral-400" data-fs="xs">
                {video.date}
              </div>

              <div className="c-badge" data-mb="1" data-mt="auto" data-variant="primary">
                {t(`resource.status.${video.resource.status}`)}
              </div>
            </div>

            <Resource {...video.resource} />
          </li>
        ))}
      </ul>
    </>
  );
}
