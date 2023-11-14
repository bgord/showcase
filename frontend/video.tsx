import * as bg from "@bgord/frontend";
import prettyBytes from "pretty-bytes-es5";
import { h } from "preact";
import { useQueryClient } from "react-query";

import * as api from "./api";
import * as types from "./types";
import * as UI from "./ui";
import * as Resource from "./resource";

import { VideoEdit } from "./video-edit";
import {
  VideoPlayerControls,
  VideoMiniPlayerControls,
} from "./video-player-controls";

export function Video(props: types.VideoType) {
  const queryClient = useQueryClient();

  const hover = bg.useHover();
  const video = bg.useVideo(props.name);

  return (
    <li
      data-display="flex"
      data-wrap="nowrap"
      data-gap="24"
      data-p="6"
      data-max-width="100%"
      data-bw="1"
      data-bc="gray-300"
    >
      <div
        data-display="flex"
        data-direction="column"
        data-gap="12"
        data-width="100%"
        data-fs="12"
      >
        <div
          data-display="flex"
          data-cross="baseline"
          data-wrap="nowrap"
          data-gap="12"
          data-max-width="100%"
          data-bcb="gray-300"
          data-bwb="1"
          data-pb="3"
        >
          <Resource.Title {...props} />

          <UI.Text data-transform="nowrap" data-ml="auto">
            {props.date}
          </UI.Text>
        </div>

        <div data-display="flex" data-gap="24">
          <div
            data-position="relative"
            data-display="flex"
            data-main="end"
            data-mx="auto"
            data-bg="black"
            {...hover.attach}
            {...bg.Rhythm().times(13).style.square}
          >
            {bg.getSafeWindow() && (
              <video
                data-max-width="100%"
                data-max-height="100%"
                {...video.props.video}
              />
            )}
            {hover.isHovering && <VideoMiniPlayerControls {...video} />}
          </div>

          <div
            data-display="flex"
            data-direction="column"
            data-grow="1"
            data-gap="3"
          >
            <VideoPlayerControls {...video} />

            <div data-display="flex" data-cross="center" data-gap="12">
              <Resource.Status {...props.Resource} />

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <Resource.Publish
                  id={props.id as types.ResourceType["id"]}
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <Resource.Schedule
                  id={props.id as types.ResourceType["id"]}
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <Resource.Cancel
                  id={props.id as types.ResourceType["id"]}
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.scheduled && (
                <Resource.Refresh
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <Resource.Unpublish
                  id={props.id as types.ResourceType["id"]}
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              <UI.Text data-ml="auto">{prettyBytes(props.sizeInBytes)}</UI.Text>
            </div>

            {props.Resource.status === types.ResourceStatusEnum.draft && (
              <Resource.UploadedAt {...props.Resource} />
            )}

            {props.Resource.status === types.ResourceStatusEnum.published && (
              <Resource.PublishedAt {...props.Resource} />
            )}

            {props.Resource.status === types.ResourceStatusEnum.scheduled && (
              <Resource.ScheduledFor {...props.Resource} />
            )}

            <div data-display="flex" data-gap="6" data-mt="auto">
              <VideoEdit {...props} />

              {props.Resource.status === types.ResourceStatusEnum.published && (
                <Resource.ShowcaseLink {...props.Resource} />
              )}

              <Resource.Download href={`/${props.name}`} />

              <Resource.Preview href={`/${props.name}`} />

              {bg.getSafeWindow() && (
                <Resource.LinkCopy
                  link={`${window.location.origin}/${props.name}`}
                />
              )}

              {props.Resource.status === types.ResourceStatusEnum.draft && (
                <Resource.Delete
                  id={props.id as types.ResourceType["id"]}
                  callback={() =>
                    queryClient.invalidateQueries(api.keys.allVideos)
                  }
                />
              )}

              <Resource.History data-ml="auto" id={props.Resource.id} />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
