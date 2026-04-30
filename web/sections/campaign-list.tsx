import * as bg from "@bgord/ui";
import { Link } from "@tanstack/react-router";
import { Eye, Group } from "iconoir-react";
import * as Components from "../components";
import { newsletterRoute } from "../router";

export function CampaignList() {
  const t = bg.useTranslations();
  const { campaigns } = newsletterRoute.useLoaderData();

  return (
    <>
      {campaigns.length === 0 && (
        <Components.Empty data-mt="12" data-mx="auto">
          {t("campaigns.empty")}
        </Components.Empty>
      )}

      {campaigns.length > 0 && <header data-fw="bold">{t("campaigns.header")}</header>}

      <ul data-gap="5" data-stack="y">
        {campaigns.map((campaign) => (
          <li data-cross="center" data-gap="3" data-stack="x" key={campaign.id}>
            <div className="c-badge" data-variant="primary">
              {t(`campaign.trigger.name.${campaign.trigger.name}`)}
            </div>

            <Link className="c-link" data-color="neutral-0" hash={campaign.trigger.id} to="/dashboard">
              <Eye {...bg.Rhythm(16).times(1).style.square} />
            </Link>

            <div className="c-badge" data-variant="bare">
              {t(`campaign.trigger.resource_published.kind.${campaign.trigger.kind}`)}
            </div>

            <div className="c-badge" data-gap="3" data-ml="auto" data-variant="primary">
              {campaign.recipients}
              <Group {...bg.Rhythm(16).times(1).style.square} />
            </div>

            <div data-color="neutral-400" data-fs="xs">
              {/* TODO */}
              {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
              {t("campaign.created_at", { date: new Date(campaign.createdAt).toDateString() })}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
