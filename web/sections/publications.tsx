import { landingRoute } from "../router";

export function Publications() {
  const { publications } = landingRoute.useLoaderData();

  return (
    <ul>
      {publications.map((publication) => {
        if (publication.kind === "audio") return <li key={publication.id}>audio</li>;
        if (publication.kind === "video") return <li key={publication.id}>video</li>;
        return (
          <li key={publication.id}>
            <img
              alt={publication.title}
              data-width="100%"
              loading="lazy"
              src={`/api/ingest?key=${encodeURIComponent(publication.original)}`}
            />

            <div data-stack="x" data-gap="2" data-fs="sm" data-color="neutral-500" data-cross="baseline">
              <strong data-mr="3" data-fw="bold" data-color="neutral-400">
                {publication.title}
              </strong>

              <div data-ml="auto" data-transform="nowrap" data-fs="xs">
                <span>{publication.location}</span>
                <span data-mx="2">//</span>
                <span>{publication.date}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
