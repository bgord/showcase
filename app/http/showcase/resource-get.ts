import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Showcase from "+showcase";

type Dependencies = {
  RemoteFileStorage: bg.RemoteFileStoragePort;
  ResourceAccessPolicy: Showcase.Services.ResourceAccessPolicy;
};

export const ResourceGet =
  (deps: Dependencies): bg.EndpointPort =>
  async (context) => {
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
