import { notFound } from "next/navigation";

// Any path that matches no route (middleware sends unknown paths to /[locale]/_unknown) renders the localised 404.
export default function CatchAll() {
  notFound();
}
