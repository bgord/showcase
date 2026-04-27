import { TranslationsContext } from "@bgord/ui";
import { HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { OnlineStatusBar } from "./components/online-status-bar";
import { rootRoute } from "./router";
import { Navigation } from "./sections";

export function Shell() {
  const { i18n, session } = rootRoute.useLoaderData();

  if (!i18n) return null;
  return (
    <html lang={i18n.language}>
      <head>
        <HeadContent />
      </head>
      <body data-mx="auto">
        <div id="root">
          <TranslationsContext.Provider value={i18n}>
            {session && <Navigation />}
            <Outlet />
            <OnlineStatusBar />
          </TranslationsContext.Provider>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
