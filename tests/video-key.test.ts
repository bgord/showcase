import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("VideoKeyFactory", () => {
  test("stable", () => {
    expect(Showcase.VO.VideoKeyFactory.stable(mocks.resourceId)).toEqual(mocks.videoObjectKey);
  });

  test("extract", () => {
    expect(Showcase.VO.VideoKeyFactory.extract(mocks.videoObjectKey)).toEqual(mocks.resourceId);
  });
});
