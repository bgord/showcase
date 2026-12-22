import { describe, expect, test } from "bun:test";
import * as Campaigns from "+campaigns";
import * as Newsletter from "+newsletter";
import * as Showcase from "+showcase";

const commands = Object.entries({
  ...Campaigns.Commands,
  ...Newsletter.Commands,
  ...Showcase.Commands,
}).filter(([_, value]) => typeof value === "string");

describe("commands", () => {
  test.each(commands)("%s", (name, command) => {
    expect(command).toEqual(name);
  });
});
