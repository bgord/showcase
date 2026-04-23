import * as bg from "@bgord/ui";
import { audiosRoute } from "../router";
import * as Sections from "../sections";

export function AudioList() {
  const t = bg.useTranslations();
  const { audios } = audiosRoute.useLoaderData();

  return (
    <ul data-stack="y" data-gap="5">
      {audios.map((audio) => (
        <li
          data-stack="x"
          data-gap="5"
          key={audio.id}
          data-bc="neutral-700"
          data-bw="hairline"
          data-bs="solid"
          data-p="3"
        >
          <div data-stack="y" data-gap="5">
            <div data-stack="y" data-gap="2" data-cross="start">
              <div>{audio.title}</div>
              <div data-fs="xs" data-color="neutral-400">
                {audio.date}
              </div>

              <div className="c-badge" data-variant="primary">
                {t(`resource.status.${audio.resource.status}`)}
              </div>
            </div>

            <audio controls src={`/api/ingest?key=${encodeURIComponent(audio.key)}`} />
          </div>

          <Sections.Resource {...audio.resource} />
        </li>
      ))}
    </ul>
  );
}
