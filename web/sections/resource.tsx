import * as bg from "@bgord/ui";
import * as Sections from "../sections";
import type { ResourceSnapshot } from "../../modules/publishing/value-objects/resource-snapshot";

export function Resource(props: ResourceSnapshot) {
  const t = bg.useTranslations();

  return (
    <div data-stack="y" data-ml="auto" data-gap="2">
      <div data-stack="x" data-gap="3">
        {props.status === "draft" && <Sections.ResourcePublish {...props} />}
        {props.status === "draft" && <Sections.ResourceSchedule {...props} />}
        {props.status === "published" && <Sections.ResourceUnpublish {...props} />}
        {props.status === "scheduled" && <Sections.ResourceCancel {...props} />}
      </div>

      {props.status === "draft" && <Sections.ResourceDelete {...props} />}

      <div data-fs="xs" data-color="neutral-500" suppressHydrationWarning data-ml="auto" data-mt="auto">
        {t("resource.updated_at", { date: new Date(props.updatedAt).toDateString() })}
      </div>
    </div>
  );
}
