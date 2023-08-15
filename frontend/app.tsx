import Router from "preact-router";
import { h } from "preact";
import { QueryClient, QueryClientProvider } from "react-query";
import * as bg from "@bgord/frontend";
import type { Schema, TranslationsType } from "@bgord/node";
import { SkipNavLink, SkipNavContent } from "@reach/skip-nav";

import * as types from "./types";
import { Toasts } from "./toasts";
import { Navigation } from "./navigation";
import { BuildMetaDataType } from "./build-meta";

import { Photos, InitialPhotosDataType } from "./photos";
import { Audios, InitialAudiosDataType } from "./audios";
import { Videos, InitialVideosDataType } from "./videos";
import { Newsletter, InitialNewsletterDataType } from "./newsletter";

export type InitialDataType = InitialPhotosDataType &
  InitialAudiosDataType &
  InitialVideosDataType &
  InitialNewsletterDataType &
  BuildMetaDataType & {
    url: string;
    language: Schema.LanguageType;
    translations: TranslationsType;
  };

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnMount: false } },
});

export function App(props: InitialDataType) {
  queryClient.setQueryData(["photos", { status: undefined }], props.photos);
  queryClient.setQueryData(["audios", { status: undefined }], props.audios);
  queryClient.setQueryData(["videos", { status: undefined }], props.videos);
  queryClient.setQueryData(
    [
      "newsletter-signups",
      { status: undefined, createdAt: types.TimestampFiltersEnum.all },
    ],
    props.newsletterSignups
  );

  return (
    <QueryClientProvider client={queryClient}>
      <bg.TranslationsContextProvider
        value={{ translations: props.translations, language: props.language }}
      >
        <bg.ToastsContextProvider>
          <SkipNavLink as="a" />
          <Navigation />
          <SkipNavContent as="div" />

          <Router url={props.url}>
            <Photos path="/photos" />
            <Audios path="/audios" />
            <Videos path="/videos" />
            <Newsletter path="/newsletter" />
          </Router>

          <Toasts />
        </bg.ToastsContextProvider>
      </bg.TranslationsContextProvider>
    </QueryClientProvider>
  );
}
