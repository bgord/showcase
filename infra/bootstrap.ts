import { createAuthAdapters } from "+infra/adapters/auth";
import { createCampaignsAdapters } from "+infra/adapters/campaigns";
import { createHistoryAdapters } from "+infra/adapters/history";
import { createNewsletterAdapters } from "+infra/adapters/newsletter";
import { createPreferencesAdapters } from "+infra/adapters/preferences";
import { createShowcaseAdapters } from "+infra/adapters/showcase";
import { createSystemAdapters } from "+infra/adapters/system";
import { createEnvironmentLoader } from "+infra/env";
import { createTools } from "+infra/tools";
import { createPrerequisites } from "+infra/tools/prerequisites";

export async function bootstrap() {
  const EnvironmentLoader = await createEnvironmentLoader();
  const Env = await EnvironmentLoader.load();

  const System = await createSystemAdapters(Env);
  const Tools = await createTools(Env, System);

  const Auth = createAuthAdapters();
  const History = createHistoryAdapters({ ...System, ...Tools });
  const Preferences = createPreferencesAdapters();
  const Newsletter = createNewsletterAdapters({ ...System, ...Tools });
  const Showcase = createShowcaseAdapters({ ...System, ...Tools });
  const Campaigns = createCampaignsAdapters();

  return {
    Env,
    Adapters: { Auth, History, Preferences, System, Newsletter, Showcase, Campaigns },
    Tools: { ...Tools, Prerequisites: createPrerequisites(Env, { ...System, ...Tools }) },
  };
}

export type BootstrapType = Awaited<ReturnType<typeof bootstrap>>;
