import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("Location", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.Location, "a".repeat(64)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.Location, "A".repeat(64)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.Location, null)).toThrow("location.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.Location, 123)).toThrow("location.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.Location, "")).toThrow("location.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.Location, `${"a".repeat(64)}a`)).toThrow("location.too.long");
  });
});
