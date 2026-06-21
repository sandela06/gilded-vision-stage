import { Link } from "@tanstack/react-router";

const links = [
  { to: "/home", label: "Home" },
  { to: "/properties", label: "Properties" },
  { to: "/investment", label: "Investment" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav({ dark = false }: { dark?: boolean }) {
  return (
    <nav
      className={`liquid-glass rounded-xl px-4 py-2 flex items-center justify-between ${
        dark ? "text-white" : "text-white"
      }`}
    >
      <Link to="/" className="text-2xl font-semibold tracking-tight">
        OUTLIER
      </Link>
      <div className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="text-sm transition-colors hover:text-gray-300"
            activeProps={{ className: "text-sm text-white font-medium" }}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <Link
        to="/contact"
        className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
      >
        Start a Chat
      </Link>
    </nav>
  );
}
