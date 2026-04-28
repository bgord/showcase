import * as bg from "@bgord/ui";
import type { ShowcaseSnapshot } from "../../modules/showcase/queries/list-showcase";

type Props = { publications: ReadonlyArray<ShowcaseSnapshot> };

export function Publications(props: Props) {
  return (
    <ul data-stack="y" data-gap="16">
      {props.publications.map((publication) => {
        if (publication.kind === "audio")
          return (
            <li key={publication.id}>
              <audio
                controls
                src={`/api/ingest?key=${encodeURIComponent(publication.key)}`}
                data-width="100%"
              ></audio>

              <div data-stack="x" data-gap="2" data-fs="sm" data-color="neutral-500" data-cross="baseline">
                <strong data-mr="3" data-fw="bold" data-color="neutral-400">
                  {publication.title}
                </strong>

                <div data-ml="auto" data-transform="nowrap" data-fs="xs">
                  {publication.date}
                </div>
              </div>
            </li>
          );
        if (publication.kind === "video")
          return (
            <li key={publication.id}>
              <video
                controls
                data-width="100%"
                data-object-fit="contain"
                data-object-position="center"
                {...bg.Rhythm(540).times(1).style.maxWidth}
              >
                <source src={`/api/ingest?key=${encodeURIComponent(publication.key)}`} type="video/mp4" />
              </video>

              <div data-stack="x" data-gap="2" data-fs="sm" data-color="neutral-500" data-cross="baseline">
                <strong data-mr="3" data-fw="bold" data-color="neutral-400">
                  {publication.title}
                </strong>

                <div data-ml="auto" data-transform="nowrap" data-fs="xs">
                  {publication.date}
                </div>
              </div>
            </li>
          );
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
