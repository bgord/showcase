import * as bg from "@bgord/bun";
import * as Publishing from "+publishing";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";

type Dependencies = {
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceAccessPolicy: Publishing.OHQ.ResourceAccessPolicy;
};

export const ResourceGet = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const key = v.parse(tools.ObjectKey, c.req.query("key"));

  const head = await deps.RemoteFileStorage.head(key);
  if (!head.exists) return c.notFound();

  const ifNoneMatchHeader = c.req.header("if-none-match");

  if (ifNoneMatchHeader && bg.Hash.fromString(ifNoneMatchHeader).matches(head.etag)) {
    return bg.CacheFileMustRevalidate.notModified(head);
  }

  const stream = await deps.RemoteFileStorage.getStream(key);
  if (!stream) return c.notFound();

  return new Response(stream, { headers: bg.CacheFileMustRevalidate.fresh(head) });
};
