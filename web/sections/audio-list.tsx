import { audiosRoute } from "../router";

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
          <audio src={`/api/ingest?key=${encodeURIComponent(audio.key)}`} />

          <div data-stack="y" data-gap="2">
            <div>{audio.title}</div>
            <div data-fs="xs" data-color="neutral-400">
              {audio.date}
            </div>

            <div className="c-badge" data-variant="primary" data-mt="6">
              {audio.resource.status}
            </div>
          </div>

          <div data-stack="y" data-ml="auto" data-main="between">
            <div data-stack="x" data-gap="3">
              {audio.resource.status === "draft" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Publish
                </button>
              )}
              {audio.resource.status === "draft" && (
                <button className="c-button" data-variant="bare" type="button">
                  Schedule
                </button>
              )}
              {audio.resource.status === "published" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Unpublish
                </button>
              )}
              {audio.resource.status === "scheduled" && (
                <button className="c-button" data-variant="secondary" type="button">
                  Cancel
                </button>
              )}
            </div>

            <div data-fs="xs" data-color="neutral-500" suppressHydrationWarning data-ml="auto">
              Updated at {new Date(audio.resource.updatedAt).toDateString()}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
