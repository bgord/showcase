import * as bg from "@bgord/bun";
import type * as Queries from "+showcase/queries";
import type * as VO from "+showcase/value-objects";
import { ResourceIsDraft } from "../invariants/resource-is-draft";
import { ResourceIsPublished } from "../invariants/resource-is-published";
import { ResourceIsScheduled } from "../invariants/resource-is-scheduled";

type ResourceListActionsFacts = { status: VO.ResourceStatusEnum };

export class ResourceListActions {
  constructor(private readonly facts: ResourceListActionsFacts) {}

  calculate(): Queries.ResourceListItem["actions"] {
    const draft = ResourceIsDraft.passes({ current: this.facts.status });

    return {
      publish: bg.ActionState.of(draft),
      schedule: bg.ActionState.of(draft),
      unpublish: bg.ActionState.of(ResourceIsPublished.passes({ current: this.facts.status })),
      cancel: bg.ActionState.of(ResourceIsScheduled.passes({ current: this.facts.status })),
      delete: bg.ActionState.of(draft),
    };
  }
}
