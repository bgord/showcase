import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";

import * as types from "./types";
import * as Icons from "iconoir-react";

export function AudioPlayer(
  props: { url: types.AudioType["name"] } & h.JSX.IntrinsicElements["audio"]
) {
  const t = bg.useTranslations();
  const audio = bg.useAudio(props.url);

  return (
    <>
      <audio {...audio.props.audio} {...props} />

      <div
        data-display="flex"
        data-cross="center"
        data-wrap="nowrap"
        data-my="12"
        data-gap="12"
      >
        <Spacer />

        {["ready", "paused"].includes(audio.meta.state) && (
          <button
            type="button"
            class="c-button"
            data-variant="with-icon"
            onClick={audio.actions.play}
            title={t("audio.player.play")}
          >
            <Icons.PlayOutline />
          </button>
        )}

        {audio.meta.state === "playing" && (
          <button
            type="button"
            class="c-button"
            data-variant="with-icon"
            onClick={audio.actions.pause}
            title={t("audio.player.pause")}
          >
            <Icons.PauseOutline />
          </button>
        )}

        <div data-transform="nowrap">
          {t("audio.player.progress", {
            current: audio.meta.currentTime.formatted,
            total: audio.meta.duration.formatted,
          })}
        </div>

        <input
          class="c-range"
          data-variant="primary"
          data-width="100%"
          type="range"
          {...audio.props.player}
        />

        <Spacer />

        <div data-display="flex" data-wrap="nowrap" data-cross="center">
          <input
            class="c-range"
            data-variant="primary"
            type="range"
            step={0.01}
            {...audio.props.volume}
            style={{
              ...audio.props.volume.style,
              ...bg.Rhythm().times(3).maxWidth,
              transform: "rotate(270deg)",
            }}
          />

          {!audio.meta.muted && (
            <button
              type="button"
              class="c-button"
              data-variant="with-icon"
              onClick={audio.actions.mute}
              title={t("audio.player.mute")}
            >
              <Icons.SoundHigh />
            </button>
          )}

          {audio.meta.muted && (
            <button
              type="button"
              class="c-button"
              data-variant="with-icon"
              title={t("audio.player.unmute")}
              onClick={audio.actions.unmute}
            >
              <Icons.SoundOff />
            </button>
          )}
        </div>

        <Spacer />
      </div>
    </>
  );
}

function Spacer() {
  return (
    <div
      data-height="100%"
      data-bg="gray-300"
      {...bg.Rhythm().times(0.3).style.width}
    />
  );
}
