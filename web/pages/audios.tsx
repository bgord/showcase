// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { AudioList } from "../sections/audio-list";
import { AudioUpload } from "../sections/audio-upload";

export function Audios() {
  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <AudioUpload />
      <AudioList />
    </main>
  );
}
