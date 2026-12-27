import { ButtonLink, Wordmark } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <Wordmark />
        <p className="eyebrow mt-10">404 / Not found</p>
        <h1 className="display">Off the map.</h1>
        <p>The page you are looking for is not part of this collection.</p>
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </main>
  );
}
