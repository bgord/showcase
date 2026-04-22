import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("VideoTitle", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.VideoTitle, "a".repeat(128)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.VideoTitle, "A".repeat(128)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.VideoTitle, null)).toThrow("video.title.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.VideoTitle, 123)).toThrow("video.title.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.VideoTitle, "")).toThrow("video.title.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.VideoTitle, `${"a".repeat(128)}a`)).toThrow("video.title.too.long");
  });
});
