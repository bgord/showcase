import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("Title", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.Title, "a".repeat(128)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.Title, "A".repeat(128)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.Title, null)).toThrow("title.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.Title, 123)).toThrow("title.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.Title, "")).toThrow("title.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.Title, `${"a".repeat(128)}a`)).toThrow("title.too.long");
  });
});
