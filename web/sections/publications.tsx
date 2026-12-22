import * as bg from "@bgord/ui";
import type { ShowcaseSnapshot } from "../../modules/showcase/queries/list-showcase";
import { ResourceKindEnum } from "../../modules/showcase/value-objects/resource-kind-enum";

type Props = { publications: ReadonlyArray<ShowcaseSnapshot> };

export function Publications(props: Props) {
  return (
    <ul data-gap="16" data-stack="y">
      {props.publications.map((publication) => {
        if (publication.kind === ResourceKindEnum.audio)
          return (
            <li id={publication.id} key={publication.id}>
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <audio
                controls
                data-width="100%"
                src={`/api/ingest?key=${encodeURIComponent(publication.key)}`}
              />

              <div data-color="neutral-500" data-cross="baseline" data-fs="sm" data-gap="2" data-stack="x">
                <strong data-color="neutral-400" data-fw="bold" data-mr="3">
                  {publication.title}
                </strong>

                <div data-fs="xs" data-ml="auto" data-transform="nowrap">
                  {publication.date}
                </div>
              </div>
            </li>
          );
        if (publication.kind === ResourceKindEnum.video)
          return (
            <li id={publication.id} key={publication.id}>
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <video
                controls
                data-object-fit="contain"
                data-object-position="center"
                data-width="100%"
                {...bg.Rhythm(540).times(1).style.maxWidth}
              >
                <source src={`/api/ingest?key=${encodeURIComponent(publication.key)}`} type="video/mp4" />
              </video>

              <div data-color="neutral-500" data-cross="baseline" data-fs="sm" data-gap="2" data-stack="x">
                <strong data-color="neutral-400" data-fw="bold" data-mr="3">
                  {publication.title}
                </strong>

                <div data-fs="xs" data-ml="auto" data-transform="nowrap">
                  {publication.date}
                </div>
              </div>
            </li>
          );
        return (
          <li id={publication.id} key={publication.id}>
            <img
              alt={publication.title}
              data-width="100%"
              loading="lazy"
              src={`/api/ingest?key=${encodeURIComponent(publication.original)}`}
            />

            <div data-color="neutral-500" data-cross="baseline" data-fs="sm" data-gap="2" data-stack="x">
              <strong data-color="neutral-400" data-fw="bold" data-mr="3">
                {publication.title}
              </strong>

              <div data-fs="xs" data-ml="auto" data-transform="nowrap">
                <span>{publication.location}</span>
                {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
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
