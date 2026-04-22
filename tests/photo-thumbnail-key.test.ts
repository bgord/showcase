import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("PhotoThumbnailKeyFactory", () => {
  test("happy path", () => {
    expect(Showcase.VO.PhotoThumbnailKeyFactory.stable(mocks.resourceId)).toEqual(
      mocks.photoThumbnailObjectKey,
    );
  });
});
