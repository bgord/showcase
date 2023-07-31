import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h } from "preact";

import * as UI from "./ui";

type UseVideoReturnType = ReturnType<typeof bg.useVideo>;

export function VideoPlayerControls(props: UseVideoReturnType) {
  const t = bg.useTranslations();

  return (
    <div
      data-display="flex"
      data-cross="center"
      data-wrap="nowrap"
      data-gap="6"
    >
      {props.meta.matches([
        bg.UseVideoState.ready,
        bg.UseVideoState.paused,
      ]) && (
        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          onClick={props.actions.play}
          title={t("video.player.play")}
        >
          <Icons.PlayOutline />
        </button>
      )}

      {props.meta.isPlaying && (
        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          onClick={props.actions.pause}
          title={t("video.player.pause")}
        >
          <Icons.PauseOutline />
        </button>
      )}

      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("video.player.reset")}
        onClick={props.actions.reset}
      >
        <Icons.Restart />
      </button>

      <UI.Text data-transform="nowrap">
        {t("video.player.progress", {
          current: props.meta.currentTime.formatted,
          total: props.meta.duration.formatted,
        })}
      </UI.Text>

      <input
        class="c-range"
        data-variant="primary"
        data-grow="1"
        type="range"
        {...props.props.player}
      />

      <div
        data-display="flex"
        data-cross="center"
        data-wrap="nowrap"
        data-gap="6"
      >
        <input
          class="c-range"
          data-variant="primary"
          type="range"
          step={0.01}
          data-rotate="270"
          {...props.props.volume}
          style={{
            ...props.props.volume.style,
            ...bg.Rhythm().times(3).maxWidth,
          }}
        />

        {!props.meta.muted && (
          <button
            type="button"
            class="c-button"
            data-variant="with-icon"
            onClick={props.actions.mute}
            title={t("video.player.mute")}
          >
            <Icons.SoundHigh />
          </button>
        )}

        {props.meta.muted && (
          <button
            type="button"
            class="c-button"
            data-variant="with-icon"
            title={t("video.player.unmute")}
            onClick={props.actions.unmute}
          >
            <Icons.SoundOff />
          </button>
        )}

        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          title={t("video.player.fullscreen")}
          onClick={props.actions.triggerFullscreen}
        >
          <Icons.Movie />
        </button>
      </div>
    </div>
  );
}

export function VideoMiniPlayerControls(props: UseVideoReturnType) {
  const t = bg.useTranslations();

  return (
    <div
      data-position="absolute"
      data-inset="0"
      data-display="flex"
      data-main="center"
      data-cross="center"
      data-bg="transparent"
    >
      {props.meta.matches([
        bg.UseVideoState.ready,
        bg.UseVideoState.paused,
      ]) && (
        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          onClick={props.actions.play}
          title={t("video.player.play")}
        >
          <Icons.PlayOutline data-color="white" />
        </button>
      )}

      {props.meta.isPlaying && (
        <button
          type="button"
          class="c-button"
          data-variant="with-icon"
          onClick={props.actions.pause}
          title={t("video.player.pause")}
        >
          <Icons.PauseOutline data-color="white" />
        </button>
      )}

      <button
        type="button"
        class="c-button"
        data-variant="with-icon"
        title={t("video.player.reset")}
        onClick={props.actions.reset}
      >
        <Icons.Restart data-color="white" />
      </button>
    </div>
  );
}
