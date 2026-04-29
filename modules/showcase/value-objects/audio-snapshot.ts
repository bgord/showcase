import type * as tools from "@bgord/tools";
import type * as Showcase from "+showcase";

export type AudioSnapshot = {
  id: Showcase.VO.ResourceIdType;
  revision: tools.RevisionValueType;
  resource: Showcase.VO.ResourceSnapshot;
  key: tools.ObjectKeyType;
  title: Showcase.VO.TitleType;
  date: tools.DayIsoIdType;
};
