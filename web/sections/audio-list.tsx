import * as bg from "@bgord/ui";
import * as Components from "../components";
import { audiosRoute } from "../router";
import * as Sections from "../sections";

export function AudioList() {
  const t = bg.useTranslations();
  const { audios } = audiosRoute.useLoaderData();

  return (
    <>
      {audios.length === 0 && <Components.Empty data-mx="auto">{t("audios.empty")}</Components.Empty>}

      <ul data-gap="5" data-stack="y">
        {audios.map((audio) => (
          <li
            data-bc="neutral-700"
            data-bs="solid"
            data-bw="hairline"
            data-gap="5"
            data-p="3"
            data-stack="x"
            key={audio.id}
          >
            <div data-gap="5" data-stack="y">
              <div data-cross="start" data-gap="2" data-stack="y">
                <div>{audio.title}</div>
                <div data-color="neutral-400" data-fs="xs">
                  {audio.date}
                </div>

                <div className="c-badge" data-variant="primary">
                  {t(`resource.status.${audio.resource.status}`)}
                </div>
              </div>

              {/* biome-ignore lint: lint/a11y/useMediaCaption */}
              <audio controls src={`/api/ingest?key=${encodeURIComponent(audio.key)}`} />
            </div>

            <Sections.Resource {...audio.resource} />
          </li>
        ))}
      </ul>
    </>
  );
}
