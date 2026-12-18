
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Droplets, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Pricing", path: "/pricing" },
  { name: "Memberships", path: "/memberships" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <Droplets size={25} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              Dami<span className="text-blue-700">Clean</span>
            </h1>
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">
              Car Wash
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }: { isActive: boolean }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-blue-700"
                    : "text-slate-600 hover:text-cyan-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden lg:flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform"
        >
          Book Now
          <ArrowUpRight size={17} />
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-800 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }: { isActive: boolean }) =>
                  `font-semibold ${
                    isActive ? "text-blue-700" : "text-slate-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-cyan-500 px-6 py-3 text-center font-bold text-white"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
