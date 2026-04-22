import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("AudioKeyFactory", () => {
  test("stable", () => {
    expect(Showcase.VO.AudioKeyFactory.stable(mocks.resourceId)).toEqual(mocks.audioObjectKey);
  });

  test("extract", () => {
    expect(Showcase.VO.AudioKeyFactory.extract(mocks.audioObjectKey)).toEqual(mocks.resourceId);
  });
});
