import type * as bg from "@bgord/bun";
import type * as Showcase from "+showcase";

export type ResourceListItem = Showcase.VO.ResourceSnapshot & {
  actions: {
    publish: bg.ActionState;
    schedule: bg.ActionState;
    unpublish: bg.ActionState;
    cancel: bg.ActionState;
    delete: bg.ActionState;
  };
};
