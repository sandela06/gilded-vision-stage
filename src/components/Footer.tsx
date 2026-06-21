import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="text-2xl font-semibold tracking-tight mb-4" style={{ letterSpacing: "-0.04em" }}>
            OUTLIER
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Crafting iconic addresses for those who define tomorrow.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4 text-white/90">Explore</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/properties" className="hover:text-white">Properties</Link></li>
            <li><Link to="/investment" className="hover:text-white">Investment</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4 text-white/90">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Outlier Tower, Sky District</li>
            <li>hello@outlier.estate</li>
            <li>+1 (555) 010-2024</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4 text-white/90">Social</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">Instagram</a></li>
            <li><a href="#" className="hover:text-white">LinkedIn</a></li>
            <li><a href="#" className="hover:text-white">X / Twitter</a></li>
            <li><a href="#" className="hover:text-white">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Outlier Real Estate. All rights reserved.
      </div>
    </footer>
  );
}
