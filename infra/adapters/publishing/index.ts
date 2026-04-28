import type * as bg from "@bgord/bun";
import type * as Publishing from "+publishing";
import { GetResourceQuery } from "./get-resource.adapter";
import { ListResourcesScheduledForPublicationQuery } from "./list-resources-scheduled-for-publication.adapter";
import { ResourceExistsQuery } from "./resource-exists.adapter";
import { createResourceRepository } from "./resource-repository.adapter";

type Dependencies = {
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  EventStore: bg.EventStorePort<Publishing.Aggregates.ResourceEventType>;
};

export function createPublishingAdapters(deps: Dependencies) {
  return {
    ResourceRepository: createResourceRepository(deps),
    ResourceExistsQuery,
    ListResourcesScheduledForPublicationQuery,
    GetResourceQuery,
  };
}
