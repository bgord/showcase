import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("PhotoThumbnailKeyFactory", () => {
  test("stable", () => {
    expect(Showcase.VO.PhotoThumbnailKeyFactory.stable(mocks.resourceId)).toEqual(
      mocks.photoThumbnailObjectKey,
    );
  });
});
