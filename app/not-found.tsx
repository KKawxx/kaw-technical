import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container not-found">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>Page not found.</h1>
      <p>The content you are looking for does not exist or is not published.</p>
      <Link href="/" className="button-primary">
        Back to home
      </Link>
    </main>
  );
}
