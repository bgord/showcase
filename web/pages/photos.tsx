// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { PhotoList } from "../sections/photo-list";
import { PhotoUpload } from "../sections/photo-upload";

export function Photos() {
  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <PhotoUpload />
      <PhotoList />
    </main>
  );
}
