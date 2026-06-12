// fallow-ignore-file circular-dependencies
import { CSS, JS, META } from "@bgord/ui";
import {
  createRootRouteWithContext,
  createRoute,
  lazyRouteComponent,
  Router,
  redirect,
} from "@tanstack/react-router";
import { Campaigns, I18N, Newsletter, Session, Showcase } from "./api";
import { NotFound } from "./not-found";
import { Shell } from "./shell";

type RouterContext = {
  request: Request | null;
  nonce: string;
  config: { hcaptchaSitekey: string; NEWSLETTER_SIGN_UP_ENABLED: boolean };
};

export const rootRoute = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [...META, { title: "SHOWCASE | by bgord" }],
    links: [...CSS("/public/main.min.css"), ...CSS("/public/custom.css")],
    scripts: [JS("/public/entry-client.js")],
  }),
  component: Shell,
  staleTime: Number.POSITIVE_INFINITY,
  loader: async ({ context }) => {
    const [session, i18n] = await Promise.all([Session.get(context.request), I18N.get(context.request)]);

    return { session, i18n, config: context.config };
  },
  notFoundComponent: NotFound,
});

export const landingRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  component: lazyRouteComponent(() => import("./pages/landing"), "Landing"),
  beforeLoad: async ({ context }) => {
    const session = await Session.get(context.request);

    if (session) throw redirect({ to: "/dashboard" });
  },
  loader: async ({ context }) => ({ publications: await Showcase.getPublications(context.request) }),
  head: () => ({
    meta: [
      { title: "SHOWCASE | by bgord" },
      { name: "description", content: "Curated media." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://showcase.bgord.space/" },
      { property: "og:title", content: "SHOWCASE | by bgord" },
      { property: "og:description", content: "Curated media." },
      { property: "og:image", content: "https://showcase.bgord.space/public/og-image.webp" },
    ],
  }),
});

export const authenticatedRoute = createRoute({
  id: "_authenticated",
  getParentRoute: () => rootRoute,
  beforeLoad: async ({ context }) => {
    const [session, i18n] = await Promise.all([Session.get(context.request), I18N.get(context.request)]);

    if (!(session && i18n)) throw redirect({ href: "/public/login.html" });

    return { session, i18n };
  },
});

export const homeRoute = createRoute({
  path: "/dashboard",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/home"), "Home"),
  loader: async ({ context }) => ({ publications: await Showcase.getPublications(context.request) }),
});

export const photosRoute = createRoute({
  path: "/photos",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/photos"), "Photos"),
  loader: async ({ context }) => ({ photos: await Showcase.getPhotos(context.request) }),
});

export const audiosRoute = createRoute({
  path: "/audios",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/audios"), "Audios"),
  loader: async ({ context }) => ({ audios: await Showcase.getAudios(context.request) }),
});

export const videosRoute = createRoute({
  path: "/videos",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/videos"), "Videos"),
  loader: async ({ context }) => ({ videos: await Showcase.getVideos(context.request) }),
});

export const newsletterRoute = createRoute({
  path: "/newsletter",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/newsletter"), "Newsletter"),
  loader: async ({ context }) => ({
    signUps: await Newsletter.getSignUps(context.request),
    campaigns: await Campaigns.list(context.request),
  }),
});

const profileRoute = createRoute({
  path: "/profile",
  getParentRoute: () => authenticatedRoute,
  component: lazyRouteComponent(() => import("./pages/profile"), "Profile"),
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  authenticatedRoute.addChildren([
    homeRoute,
    profileRoute,
    photosRoute,
    audiosRoute,
    videosRoute,
    newsletterRoute,
  ]),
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
