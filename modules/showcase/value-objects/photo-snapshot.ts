import type * as tools from "@bgord/tools";
import type * as Publishing from "+publishing";
import type * as Showcase from "+showcase";

export type PhotoSnapshot = {
  id: Publishing.VO.ResourceIdType;
  revision: tools.RevisionValueType;
  resource: Publishing.VO.ResourceSnapshot;
  original: tools.ObjectKeyType;
  thumbnail: tools.ObjectKeyType;
  title: Showcase.VO.TitleType;
  location: Showcase.VO.LocationType;
  date: tools.DayIsoIdType;
};
