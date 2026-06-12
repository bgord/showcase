// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { VideoList } from "../sections/video-list";
import { VideoUpload } from "../sections/video-upload";

export function Videos() {
  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <VideoUpload />
      <VideoList />
    </main>
  );
}
