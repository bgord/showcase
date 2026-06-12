import * as bg from "@bgord/ui";
import type { ResourceSnapshot } from "../../modules/showcase/value-objects/resource-snapshot";
import * as Components from "../components";
import { ResourceCancel } from "../sections/resource-cancel";
import { ResourceDelete } from "../sections/resource-delete";
import { ResourcePublish } from "../sections/resource-publish";
import { ResourceSchedule } from "../sections/resource-schedule";
import { ResourceUnpublish } from "../sections/resource-unpublish";

export function Resource(props: ResourceSnapshot) {
  const t = bg.useTranslations();

  return (
    <div data-gap="2" data-ml="auto" data-stack="y">
      <div data-gap="3" data-stack="x">
        {props.status === "draft" && <ResourcePublish {...props} />}
        {props.status === "draft" && <ResourceSchedule {...props} />}
        {props.status === "published" && <ResourceUnpublish {...props} />}
        {props.status === "scheduled" && <ResourceCancel {...props} />}
      </div>

      {props.status === "draft" && <ResourceDelete {...props} />}

      <Components.Timestamp data-ml="auto" data-mt="auto">
        {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
        {t("resource.updated_at", { date: new Date(props.updatedAt).toDateString() })}
      </Components.Timestamp>
    </div>
  );
}
