import Router from "preact-router";
import { h } from "preact";
import { QueryClient, QueryClientProvider } from "react-query";
import * as bg from "@bgord/frontend";
import type { Schema, TranslationsType } from "@bgord/node";
import { SkipNavLink, SkipNavContent } from "@reach/skip-nav";

import * as api from "./api";
import * as types from "./types";
import { Toasts } from "./toasts";
import { Navigation } from "./navigation";

import { Photos, InitialPhotosDataType } from "./photos";
import { Audios, InitialAudiosDataType } from "./audios";
import { Videos, InitialVideosDataType } from "./videos";
import { Newsletter, InitialNewsletterDataType } from "./newsletter";

export type InitialDataType = InitialPhotosDataType &
  InitialAudiosDataType &
  InitialVideosDataType &
  InitialNewsletterDataType &
  types.BuildMetaDataType & {
    url: string;
    language: Schema.LanguageType;
    translations: TranslationsType;
    email: types.EmailType;
  };

const queryClient = new QueryClient();

export function App(props: InitialDataType) {
  const emptyFilter = { status: undefined };

  queryClient.setQueryData(api.keys.photos(emptyFilter), props.photos);
  queryClient.setQueryData(api.keys.audios(emptyFilter), props.audios);
  queryClient.setQueryData(api.keys.videos(emptyFilter), props.videos);
  queryClient.setQueryData(
    api.keys.newsletterSignups({
      ...emptyFilter,
      createdAt: types.TimestampFiltersEnum.all,
    }),
    props.newsletterSignups
  );

  return (
    <QueryClientProvider client={queryClient}>
      <bg.TranslationsContextProvider
        value={{ translations: props.translations, language: props.language }}
      >
        <bg.ToastsContextProvider>
          <SkipNavLink as="a" />
          <Navigation email={props.email} />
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
