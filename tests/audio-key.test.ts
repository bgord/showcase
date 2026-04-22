import { describe, expect, test } from "bun:test";
import * as Showcase from "+showcase";
import * as mocks from "./mocks";

describe("AudioKeyFactory", () => {
  test("happy path", () => {
    expect(Showcase.VO.AudioKeyFactory.stable(mocks.resourceId)).toEqual(mocks.audioObjectKey);
  });
});
