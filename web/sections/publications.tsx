import { landingRoute } from "../router";

export function Publications() {
  landingRoute.useLoaderData();

  return <div>Publications</div>;
}
