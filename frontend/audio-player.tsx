import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";

import * as types from "./types";
import * as Icons from "iconoir-react";

export function AudioPlayer(
  props: { url: types.AudioType["name"] } & h.JSX.IntrinsicElements["audio"]
) {
  const audio = bg.useAudio(props.url);

  return (
    <>
      <audio {...audio.props.audio} {...props} />

      <div data-mt="6">
        <div data-display="flex" data-main="between">
          <div>{`${audio.meta.currentTime.formatted} / ${audio.meta.duration.formatted}`}</div>

          <div data-display="flex" data-cross="center" data-gap="12">
            <div>{audio.meta.volume.formatted}%</div>

            <input
              class="c-range"
              type="range"
              step={0.01}
              style={{
                background: `linear-gradient(to right, #4b5563 ${audio.meta.volume.formatted}%, #e5e7eb ${audio.meta.volume.formatted}%)`,
              }}
              {...audio.props.volume}
            />

            {!audio.meta.muted && (
              <button
                type="button"
                class="c-button"
                data-variant="with-icon"
                onClick={audio.actions.mute}
              >
                <Icons.SoundHigh />
              </button>
            )}

            {audio.meta.muted && (
              <button
                type="button"
                class="c-button"
                data-variant="with-icon"
                onClick={audio.actions.unmute}
              >
                <Icons.SoundOff />
              </button>
            )}
          </div>
        </div>

        <div
          data-display="flex"
          data-cross="center"
          data-wrap="nowrap"
          data-gap="12"
        >
          {["ready", "paused"].includes(audio.meta.state) && (
            <button
              type="button"
              class="c-button"
              data-variant="with-icon"
              onClick={audio.actions.play}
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
            >
              <Icons.PauseOutline />
            </button>
          )}

          <input
            class="c-range"
            type="range"
            data-width="100%"
            style={{
              background: `linear-gradient(to right, #4b5563 ${audio.meta.percentage}%, #e5e7eb ${audio.meta.percentage}%)`,
            }}
            {...audio.props.player}
          />
        </div>
      </div>
    </>
  );
}
