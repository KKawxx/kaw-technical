import Link from "next/link";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="brand">
          KAW<span>.</span>
        </Link>

        <p>
          Network Engineering &middot; Security &middot; Infrastructure
        </p>

        <span className="footer-copy">
          &copy; {year} KAW.
        </span>
      </div>
    </footer>
  );
}