import { landingRoute } from "../router";

export function Publications() {
  const { publications } = landingRoute.useLoaderData();

  return (
    <ul>
      {publications.map((publication) => {
        if (publication.kind === "audio") return <li key={publication.id}>audio</li>;
        if (publication.kind === "video") return <li key={publication.id}>video</li>;
        return <li key={publication.id}>photo</li>;
      })}
    </ul>
  );
}
