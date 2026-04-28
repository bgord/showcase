import * as bg from "@bgord/ui";
import { photosRoute } from "../router";
import * as Sections from "../sections";
import * as Components from "../components";

export function PhotoList() {
  const t = bg.useTranslations();
  const { photos } = photosRoute.useLoaderData();

  return (
    <>
      {photos.length === 0 && <Components.Empty data-mx="auto">{t("photos.empty")}</Components.Empty>}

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
              src={`/api/ingest?key=${encodeURIComponent(photo.thumbnail)}`}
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
                {t(`resource.status.${photo.resource.status}`)}
              </div>
            </div>

            <Sections.Resource {...photo.resource} />
          </li>
        ))}
      </ul>
    </>
  );
}
