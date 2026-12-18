
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  ShieldCheck,
  Sparkles,
  Clock,
  Star,
  CheckCircle,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";

const services = [
  {
    title: "Exterior Foam Wash",
    description: "Remove dirt and grime with a gentle, premium foam wash.",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
    icon: Droplets,
  },
  {
    title: "Interior Detailing",
    description: "Give your seats, carpets, and dashboard a fresh new look.",
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80",
    icon: Sparkles,
  },
  {
    title: "Ceramic Protection",
    description: "Protect your vehicle's paint and maintain its glossy finish.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80",
    icon: ShieldCheck,
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Safe Car Products",
    description: "Quality cleaning products designed for vehicle care.",
  },
  {
    icon: Sparkles,
    title: "Professional Results",
    description: "Careful cleaning with attention to every detail.",
  },
  {
    icon: Clock,
    title: "Convenient Service",
    description: "Get your car cleaned without wasting your day.",
  },
];

function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#1D4ED8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <Sparkles size={16} />
              Premium Car Care
            </span>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Give Your Car the
              <span className="text-cyan-300"> Clean It Deserves.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-blue-100 md:text-lg">
              Experience professional car washing and detailing that
              brings back your vehicle's beauty, freshness, and shine.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button>
                <Link to="/contact" className="flex items-center gap-2">
                  Schedule Your Wash <ArrowRight size={18} />
                </Link>
              </Button>

              <Link
                to="/services"
                className="rounded-full border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-blue-700"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-cyan-300" />
                Quality Products
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-cyan-300" />
                Professional Care
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-cyan-300/20 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=80"
              alt="Beautifully cleaned luxury car"
              className="relative h-[350px] w-full rounded-[2rem] object-cover shadow-2xl md:h-[480px]"
            />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900">
                Premium Car Care
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3 lg:px-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex items-start gap-4"
            >
              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                <benefit.icon size={25} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F8FAFC] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What We Offer"
            title="Complete Care for Your Vehicle"
            description="From a quick exterior wash to detailed interior care, we help your vehicle look its best."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                    <service.icon size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <Link
                    to="/services"
                    className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 hover:text-cyan-600"
                  >
                    Learn More <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F172A] px-5 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <p className="font-bold uppercase tracking-[3px] text-cyan-400">
            Ready for a fresh look?
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">
            Your Car Deserves the Best Care.
          </h2>

          <p className="mt-5 leading-7 text-slate-400">
            Book your next wash with DamiClean and experience the difference.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-4 font-bold text-white transition hover:bg-cyan-400"
          >
            Book Your Wash <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

export default Home;
