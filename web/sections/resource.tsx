import * as bg from "@bgord/ui";
import type { ResourceSnapshot } from "../../modules/showcase/value-objects/resource-snapshot";
import * as Components from "../components";
import * as Sections from "../sections";

export function Resource(props: ResourceSnapshot) {
  const t = bg.useTranslations();

  return (
    <div data-gap="2" data-ml="auto" data-stack="y">
      <div data-gap="3" data-stack="x">
        {props.status === "draft" && <Sections.ResourcePublish {...props} />}
        {props.status === "draft" && <Sections.ResourceSchedule {...props} />}
        {props.status === "published" && <Sections.ResourceUnpublish {...props} />}
        {props.status === "scheduled" && <Sections.ResourceCancel {...props} />}
      </div>

      {props.status === "draft" && <Sections.ResourceDelete {...props} />}

      <Components.Timestamp data-ml="auto" data-mt="auto">
        {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
        {t("resource.updated_at", { date: new Date(props.updatedAt).toDateString() })}
      </Components.Timestamp>
    </div>
  );
}
