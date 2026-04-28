import * as bg from "@bgord/ui";
import * as Components from "../components";
import { photosRoute } from "../router";
import * as Sections from "../sections";

export function PhotoList() {
  const t = bg.useTranslations();
  const { photos } = photosRoute.useLoaderData();

  return (
    <>
      {photos.length === 0 && <Components.Empty data-mx="auto">{t("photos.empty")}</Components.Empty>}

      <ul data-gap="5" data-stack="y">
        {photos.map((photo) => (
          <li
            data-bc="neutral-700"
            data-bs="solid"
            data-bw="hairline"
            data-gap="5"
            data-p="3"
            data-stack="x"
            key={photo.id}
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

            <div data-gap="2" data-stack="y">
              <div>{photo.title}</div>
              <div data-color="neutral-300" data-fs="sm">
                {photo.location}
              </div>
              <div data-color="neutral-400" data-fs="xs">
                {photo.date}
              </div>

              <div className="c-badge" data-mt="6" data-variant="primary">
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
