import * as Publishing from "+publishing";
import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as Showcase from "+showcase";

export type PhotoSnapshot = {
  id: Publishing.VO.ResourceIdType;
  revision: tools.RevisionValueType;
  resource: Publishing.VO.ResourceSnapshot;
  originalKey: tools.ObjectKeyType;
  originalEtag: bg.HashValueType;
  thumbnailKey: tools.ObjectKeyType;
  thumbnailEtag: bg.HashValueType;
  title: Showcase.VO.TitleType;
  location: Showcase.VO.LocationType;
  date: tools.DayIsoIdType;
};
