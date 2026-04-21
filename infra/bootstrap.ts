import { createAuthAdapters } from "+infra/adapters/auth";
import { createHistoryAdapters } from "+infra/adapters/history";
import { createPreferencesAdapters } from "+infra/adapters/preferences";
import { createSystemAdapters } from "+infra/adapters/system";
import { createEnvironmentLoader } from "+infra/env";
import { createNewsletterAdapters } from "+infra/adapters/newsletter";
import { createTools } from "+infra/tools";

export async function bootstrap() {
  const EnvironmentLoader = await createEnvironmentLoader();
  const Env = await EnvironmentLoader.load();

  const System = await createSystemAdapters(Env);
  const Tools = await createTools(Env, System);

  const Auth = createAuthAdapters();
  const History = createHistoryAdapters({ ...System, ...Tools });
  const Preferences = createPreferencesAdapters();
  const Newsletter = createNewsletterAdapters({ ...System, ...Tools });

  return { Env, Adapters: { Auth, History, Preferences, System, Newsletter }, Tools };
}

export type BootstrapType = Awaited<ReturnType<typeof bootstrap>>;
