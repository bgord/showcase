import * as bg from "@bgord/frontend";
import { h, Fragment } from "preact";

import * as types from "./types";
import * as Icons from "iconoir-react";

export function AudioPlayer(
  props: {
    originalName: types.AudioType["originalName"];
  } & h.JSX.IntrinsicElements["audio"]
) {
  const audio = bg.useAudio(props.originalName);

  return (
    <>
      <audio {...audio.props.audio} {...props} />

      <div data-mt="6">
        <div data-display="flex" data-main="between">
          <div>{`${audio.meta.currentTime.formatted} / ${audio.meta.duration.formatted}`}</div>

          <div data-display="flex" data-cross="center" data-gap="12">
            <input type="range" step={0.01} {...audio.props.volume} />

            <div>{audio.meta.volume.formatted}%</div>

            {!audio.meta.muted && (
              <button
                type="button"
                class="c-button"
                data-variant="bare"
                onClick={audio.actions.mute}
              >
                <Icons.SoundHigh />
              </button>
            )}

            {audio.meta.muted && (
              <button
                type="button"
                class="c-button"
                data-variant="bare"
                onClick={audio.actions.unmute}
              >
                <Icons.SoundOff />
              </button>
            )}
          </div>
        </div>

        <div data-display="flex" data-wrap="nowrap" data-gap="12">
          {["ready", "paused"].includes(audio.meta.state) && (
            <button
              type="button"
              class="c-button"
              data-variant="bare"
              onClick={audio.actions.play}
            >
              <Icons.PlayOutline />
            </button>
          )}

          {audio.meta.state === "playing" && (
            <button
              type="button"
              class="c-button"
              data-variant="bare"
              onClick={audio.actions.pause}
            >
              <Icons.PauseOutline />
            </button>
          )}

          <input type="range" data-width="100%" {...audio.props.player} />
        </div>
      </div>
    </>
  );
}
