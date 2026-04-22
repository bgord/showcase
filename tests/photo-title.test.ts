import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("PhotoTitle", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.PhotoTitle, "a".repeat(128)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.PhotoTitle, "A".repeat(128)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.PhotoTitle, null)).toThrow("photo.title.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.PhotoTitle, 123)).toThrow("photo.title.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.PhotoTitle, "")).toThrow("photo.title.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.PhotoTitle, `${"a".repeat(128)}a`)).toThrow("photo.title.too.long");
  });
});
