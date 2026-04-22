import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("PhotoThumbnailKeyFactory", () => {
  test("stable", () => {
    expect(Showcase.VO.PhotoThumbnailKeyFactory.stable(mocks.resourceId)).toEqual(
      mocks.photoThumbnailObjectKey,
    );
  });

  test("extract", () => {
    expect(Showcase.VO.PhotoThumbnailKeyFactory.extract(mocks.photoThumbnailObjectKey)).toEqual(
      mocks.resourceId,
    );
  });
});
