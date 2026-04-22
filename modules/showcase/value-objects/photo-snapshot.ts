import * as Publishing from "+publishing";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";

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
