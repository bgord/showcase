import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("PhotoKeyFactory", () => {
  test("happy path", () => {
    expect(Showcase.VO.PhotoKeyFactory.stable(mocks.resourceId)).toEqual(mocks.photoObjectKey);
  });
});
