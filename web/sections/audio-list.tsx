import { audiosRoute } from "../router";
import * as Sections from "../sections";

export function AudioList() {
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
                {audio.resource.status}
              </div>
            </div>

            <audio controls src={`/api/ingest?key=${encodeURIComponent(audio.key)}`} />
          </div>

          <div data-stack="y" data-ml="auto" data-gap="2">
            <div data-stack="x" data-gap="3">
              {audio.resource.status === "draft" && <Sections.ResourcePublish {...audio.resource} />}
              {audio.resource.status === "draft" && <Sections.ResourceSchedule {...audio.resource} />}
              {audio.resource.status === "published" && <Sections.ResourceUnpublish {...audio.resource} />}
              {audio.resource.status === "scheduled" && <Sections.ResourceCancel {...audio.resource} />}
            </div>

            {audio.resource.status === "draft" && <Sections.ResourceDelete {...audio.resource} />}

            <div data-fs="xs" data-color="neutral-500" suppressHydrationWarning data-ml="auto" data-mt="auto">
              Updated at {new Date(audio.resource.updatedAt).toDateString()}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
