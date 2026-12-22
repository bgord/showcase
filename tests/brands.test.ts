import { describe, expect, test } from "bun:test";
import * as Campaigns from "+campaigns";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";

const { NewsletterSignUpEmail: _newsletterSignUpEmail, ...NewsletterVO } = Newsletter.VO;

const brands = Object.entries({ ...Campaigns.VO, ...NewsletterVO, ...Showcase.VO }).flatMap(
  ([name, value]) =>
    value instanceof Object && "pipe" in value
      ? value.pipe.filter((action) => action.type === "brand").map((action) => [name, action.name])
      : [],
);

describe("brands", () => {
  test.each(brands)("%s", (name, brand) => {
    expect(brand).toEqual(name);
  });
});
