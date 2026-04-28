import * as bg from "@bgord/ui";
import { videosRoute } from "../router";
import * as Sections from "../sections";
import * as Components from "../components";

export function VideoList() {
  const t = bg.useTranslations();
  const { videos } = videosRoute.useLoaderData();

  return (
    <>
      {videos.length === 0 && <Components.Empty data-mx="auto">{t("videos.empty")}</Components.Empty>}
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
                {t(`resource.status.${video.resource.status}`)}
              </div>
            </div>

            <Sections.Resource {...video.resource} />
          </li>
        ))}
      </ul>
    </>
  );
}
