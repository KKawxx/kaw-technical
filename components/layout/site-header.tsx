import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/projects", label: "Projects" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="KAW home">
          KAW<span>.</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="header-contact" href="mailto:hello@kaw.dev">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
