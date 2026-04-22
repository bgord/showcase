import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("PhotoKeyFactory", () => {
  test("stable", () => {
    expect(Showcase.VO.PhotoKeyFactory.stable(mocks.resourceId)).toEqual(mocks.photoObjectKey);
  });

  test("extract", () => {
    expect(Showcase.VO.PhotoKeyFactory.extract(mocks.photoObjectKey)).toEqual(mocks.resourceId);
  });
});
