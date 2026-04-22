import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("PhotoLocation", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.PhotoLocation, "a".repeat(64)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.PhotoLocation, "A".repeat(64)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.PhotoLocation, null)).toThrow("photo.location.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.PhotoLocation, 123)).toThrow("photo.location.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.PhotoLocation, "")).toThrow("photo.location.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.PhotoLocation, `${"a".repeat(64)}a`)).toThrow(
      "photo.location.too.long",
    );
  });
});
