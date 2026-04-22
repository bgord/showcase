import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("VideoKeyFactory", () => {
  test("happy path", () => {
    expect(Showcase.VO.VideoKeyFactory.stable(mocks.resourceId)).toEqual(mocks.videoObjectKey);
  });
});
