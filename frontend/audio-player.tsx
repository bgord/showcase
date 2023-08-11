import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";

import * as types from "./types";
import * as UI from "./ui";

export function AudioPlayer(
  props: { url: types.AudioType["name"] } & h.JSX.IntrinsicElements["audio"]
) {
  const t = bg.useTranslations();
  const audio = bg.useAudio(props.url);

  return (
    <>
      {bg.getSafeWindow() && <audio {...audio.props.audio} {...props} />}

      <div
        data-display="flex"
        data-cross="center"
        data-wrap="nowrap"
        data-gap="6"
      >
        {audio.meta.matches([
          bg.UseAudioState.ready,
          bg.UseAudioState.paused,
        ]) && (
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

        {audio.meta.isPlaying && (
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

        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          title={t("audio.player.reset")}
          onClick={audio.actions.reset}
        >
          <Icons.Restart />
        </button>

        <UI.Text data-transform="nowrap">
          {t("audio.player.progress", {
            current: audio.meta.currentTime.formatted,
            total: audio.meta.duration.formatted,
          })}
        </UI.Text>

        <input
          class="c-range"
          data-variant="primary"
          data-width="100%"
          type="range"
          {...audio.props.player}
        />

        <div data-display="flex" data-wrap="nowrap" data-cross="center">
          <input
            class="c-range"
            data-variant="primary"
            type="range"
            data-rotate="270"
            title={audio.meta.volume.formatted}
            {...audio.props.volume}
            style={{
              ...audio.props.volume.style,
              ...bg.Rhythm().times(3).maxWidth,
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
      </div>
    </>
  );
}
