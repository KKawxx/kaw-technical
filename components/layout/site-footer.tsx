import Link from "next/link";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-group">
          <Link href="/" className="brand">
            KAW<span>.</span>
          </Link>
          <p>Network Engineering · Security · Infrastructure</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <span className="footer-copy">© {year} KAW.</span>
      </div>
    </footer>
  );
}
