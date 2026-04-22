import * as Publishing from "+publishing";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";

export type VideoSnapshot = {
  id: Publishing.VO.ResourceIdType;
  revision: tools.RevisionValueType;
  resource: Publishing.VO.ResourceSnapshot;
  key: tools.ObjectKeyType;
  title: Showcase.VO.TitleType;
  date: tools.DayIsoIdType;
};
