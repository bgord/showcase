import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("BaseKeyFactory", () => {
  test("extract", () => {
    expect(Showcase.VO.BaseKeyFactory.extract(mocks.audioObjectKey)).toEqual(mocks.resourceId);
    expect(Showcase.VO.BaseKeyFactory.extract(mocks.photoObjectKey)).toEqual(mocks.resourceId);
    expect(Showcase.VO.BaseKeyFactory.extract(mocks.photoThumbnailObjectKey)).toEqual(mocks.resourceId);
    expect(Showcase.VO.BaseKeyFactory.extract(mocks.videoObjectKey)).toEqual(mocks.resourceId);
  });
});
