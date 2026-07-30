import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import type hono from "hono";
import * as v from "valibot";
import type * as infra from "+infra";
import * as Showcase from "+showcase";

type Dependencies = {
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceAccessPolicy: Showcase.OHQ.ResourceAccessPolicy;
};

export const ResourceGet = (deps: Dependencies) => async (c: hono.Context<infra.Config>) => {
  const context = new bg.RequestContextHonoAdapter(c);
  const query = context.request.query();
  const headers = context.request.headers();

  const userId = context.identity.userId();
  const key = v.parse(tools.ObjectKey, query["key"]);
  const resourceId = Showcase.VO.BaseKeyFactory.extract(key);

  const allowed = await deps.ResourceAccessPolicy.check(resourceId, { isAdmin: !!userId });
  if (!allowed) return new Response(null, { status: 404 });

  const head = await deps.RemoteFileStorage.head(key);
  if (!head.exists) return new Response(null, { status: 404 });

  const ifNoneMatchHeader = headers.get("if-none-match");
  if (ifNoneMatchHeader && bg.Hash.fromString(ifNoneMatchHeader).matches(head.etag)) {
    return bg.CacheFileMustRevalidate.notModified(head);
  }

  const stream = await deps.RemoteFileStorage.getStream(key);
  if (!stream) return new Response(null, { status: 404 });

  return new Response(stream, { headers: bg.CacheFileMustRevalidate.fresh(head) });
};
