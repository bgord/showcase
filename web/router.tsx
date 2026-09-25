// fallow-ignore-file circular-dependencies
import * as bg from "@bgord/ui";
import { createRootRouteWithContext, createRoute, Router, redirect } from "@tanstack/react-router";
import { Campaigns, I18N, Newsletter, Session, Showcase } from "./api";
import { NotFound } from "./not-found";
import { Audios as AudiosPage } from "./pages/audios";
import { Home as HomePage } from "./pages/home";
import { Landing as LandingPage } from "./pages/landing";
import { Newsletter as NewsletterPage } from "./pages/newsletter";
import { Photos as PhotosPage } from "./pages/photos";
import { Profile as ProfilePage } from "./pages/profile";
import { Videos as VideosPage } from "./pages/videos";
import { Shell } from "./shell";

type RouterContext = {
  request: Request | null;
  nonce: string;
  assetVersion: string;
  config: { hcaptchaSitekey: string; NEWSLETTER_SIGN_UP_ENABLED: boolean };
};

export const rootRoute = createRootRouteWithContext<RouterContext>()({
  head: ({ match }: { match: { context: RouterContext } }) => ({
    meta: [...bg.META, { title: "SHOWCASE | by bgord" }],
    links: [
      ...bg.CSS(bg.AssetVersion.url("/public/main.min.css", match.context.assetVersion)),
      ...bg.CSS(bg.AssetVersion.url("/public/custom.css", match.context.assetVersion)),
    ],
    scripts: [bg.JS(bg.AssetVersion.url("/public/entry-client.js", match.context.assetVersion))],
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
  component: LandingPage,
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
  component: HomePage,
  loader: async ({ context }) => ({ publications: await Showcase.getPublications(context.request) }),
});

export const photosRoute = createRoute({
  path: "/photos",
  getParentRoute: () => authenticatedRoute,
  component: PhotosPage,
  loader: async ({ context }) => ({ photos: await Showcase.getPhotos(context.request) }),
});

export const audiosRoute = createRoute({
  path: "/audios",
  getParentRoute: () => authenticatedRoute,
  component: AudiosPage,
  loader: async ({ context }) => ({ audios: await Showcase.getAudios(context.request) }),
});

export const videosRoute = createRoute({
  path: "/videos",
  getParentRoute: () => authenticatedRoute,
  component: VideosPage,
  loader: async ({ context }) => ({ videos: await Showcase.getVideos(context.request) }),
});

export const newsletterRoute = createRoute({
  path: "/newsletter",
  getParentRoute: () => authenticatedRoute,
  component: NewsletterPage,
  loader: async ({ context }) => {
    const [signUps, campaigns] = await Promise.all([
      Newsletter.getSignUps(context.request),
      Campaigns.list(context.request),
    ]);

    return { signUps, campaigns };
  },
});

const profileRoute = createRoute({
  path: "/profile",
  getParentRoute: () => authenticatedRoute,
  component: ProfilePage,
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
    dehydrate: () => ({ assetVersion: context.assetVersion }),
    hydrate: (dehydrated) => {
      context.assetVersion = dehydrated.assetVersion;
    },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
