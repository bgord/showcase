import * as bg from "@bgord/ui";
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

      {campaigns.length > 0 && <header>OK</header>}

      <ul data-gap="5" data-stack="y">
        {campaigns.map((campaign) => (
          <li key={campaign.id}>{campaign.id}</li>
        ))}
      </ul>
    </>
  );
}
