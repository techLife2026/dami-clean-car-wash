
import { Link } from "react-router-dom";
import { Droplets, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand */}
        <div>
          <div className="mb-5 flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500">
              <Droplets size={25} />
            </div>

            <h2 className="text-2xl font-extrabold">
              Dami<span className="text-cyan-400">Clean</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-slate-400">
            Professional car washing and auto detailing services.
            Keeping your vehicle fresh, clean, and shining.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/" className="hover:text-cyan-400">Home</Link>
            <Link to="/services" className="hover:text-cyan-400">Services</Link>
            <Link to="/pricing" className="hover:text-cyan-400">Pricing</Link>
            <Link to="/memberships" className="hover:text-cyan-400">Memberships</Link>
            <Link to="/contact" className="hover:text-cyan-400">Contact</Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-5 font-bold">Our Services</h3>

          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <p>Exterior Car Wash</p>
            <p>Interior Cleaning</p>
            <p>Full-Service Wash</p>
            <p>Ceramic Coating</p>
            <p>Paint Polishing</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-bold">Contact Us</h3>

          <div className="flex flex-col gap-4 text-sm text-slate-400">
            <p className="flex items-start gap-3">
              <MapPin size={19} className="text-cyan-400" />
              Your business address
            </p>

            <p className="flex items-center gap-3">
              <Phone size={19} className="text-cyan-400" />
              Your phone number
            </p>

            <p className="flex items-center gap-3">
              <Mail size={19} className="text-cyan-400" />
              Your email address
            </p>
          </div>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-white"
          >
            Book a Wash <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} DamiClean Car Wash. All rights reserved.</p>
          <p>Professional Care. Exceptional Clean.</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
