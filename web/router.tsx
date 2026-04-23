import { CSS, JS, META } from "@bgord/ui";
import {
  createRootRouteWithContext,
  createRoute,
  lazyRouteComponent,
  Router,
  redirect,
} from "@tanstack/react-router";
import * as API from "./api";
import { NotFound } from "./not-found";
import { Shell } from "./shell";

type RouterContext = { request: Request | null; nonce: string };

export const rootRoute = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [...META, { title: "panopticon" }],
    links: [...CSS("/public/main.min.css"), ...CSS("/public/custom.css")],
    scripts: [JS("/public/entry-client.js")],
  }),
  component: Shell,
  staleTime: Number.POSITIVE_INFINITY,
  loader: async ({ context }) => {
    const session = await API.Session.get(context.request);
    const i18n = await API.I18N.get(context.request);

    // @ts-expect-error
    if (!(session && i18n)) throw redirect({ to: "/public/login.html" });

    return { session, i18n };
  },
  notFoundComponent: NotFound,
});

/** @public */
export const homeRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/home"), "Home"),
});

/** @public */
export const photosRoute = createRoute({
  path: "/photos",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/photos"), "Photos"),
  loader: async ({ context }) => ({ photos: await API.Showcase.getPhotos(context.request) }),
});

/** @public */
export const audiosRoute = createRoute({
  path: "/audios",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/audios"), "Audios"),
  loader: async ({ context }) => ({ audios: await API.Showcase.getAudios(context.request) }),
});

/** @public */
export const videosRoute = createRoute({
  path: "/videos",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/videos"), "Videos"),
  loader: async ({ context }) => ({ videos: await API.Showcase.getVideos(context.request) }),
});

/** @public */
export const newsletterRoute = createRoute({
  path: "/newsletter",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/newsletter"), "Newsletter"),
  loader: async ({ context }) => ({ signups: await API.Newsletter.getSignups(context.request) }),
});

/** @public */
export const profileRoute = createRoute({
  path: "/profile",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/profile"), "Profile"),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  profileRoute,
  photosRoute,
  audiosRoute,
  videosRoute,
  newsletterRoute,
]);

export function createRouter(context: RouterContext) {
  return new Router({
    routeTree,
    context,
    defaultPreload: "intent",
    defaultViewTransition: true,
    ssr: { nonce: context.nonce },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
