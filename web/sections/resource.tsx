import * as bg from "@bgord/ui";
import type { ResourceListItem } from "../../modules/showcase/queries/resource-list-item";
import * as Components from "../components";
import { ResourceCancel } from "../sections/resource-cancel";
import { ResourceDelete } from "../sections/resource-delete";
import { ResourcePublish } from "../sections/resource-publish";
import { ResourceSchedule } from "../sections/resource-schedule";
import { ResourceUnpublish } from "../sections/resource-unpublish";

export function Resource(props: ResourceListItem) {
  const t = bg.useTranslations();

  return (
    <div data-gap="2" data-ml="auto" data-stack="y">
      <div data-gap="3" data-stack="x">
        {props.actions.publish.available && <ResourcePublish {...props} />}
        {props.actions.schedule.available && <ResourceSchedule {...props} />}
        {props.actions.unpublish.available && <ResourceUnpublish {...props} />}
        {props.actions.cancel.available && <ResourceCancel {...props} />}
      </div>

      {props.actions.delete.available && <ResourceDelete {...props} />}

      <Components.Timestamp data-ml="auto" data-mt="auto">
        {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
        {t("resource.updated_at", { date: new Date(props.updatedAt).toDateString() })}
      </Components.Timestamp>
    </div>
  );
}
