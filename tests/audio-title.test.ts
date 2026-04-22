import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import * as Showcase from "+showcase";

describe("AudioTitle", () => {
  test("happy path", () => {
    expect(v.safeParse(Showcase.VO.AudioTitle, "a".repeat(128)).success).toEqual(true);
    expect(v.safeParse(Showcase.VO.AudioTitle, "A".repeat(128)).success).toEqual(true);
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(Showcase.VO.AudioTitle, null)).toThrow("audio.title.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(Showcase.VO.AudioTitle, 123)).toThrow("audio.title.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(Showcase.VO.AudioTitle, "")).toThrow("audio.title.empty");
  });

  test("rejects too long", () => {
    expect(() => v.parse(Showcase.VO.AudioTitle, `${"a".repeat(128)}a`)).toThrow("audio.title.too.long");
  });
});
