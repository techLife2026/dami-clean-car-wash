
import { motion } from "framer-motion";
import {
  Droplets,
  Sparkles,
  ShieldCheck,
  Wind,
  Brush,
  CheckCircle,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const services = [
  {
    icon: Droplets,
    title: "Exterior Foam Wash",
    description: "A thorough exterior cleaning that removes dust, dirt, and road grime.",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
    features: ["Snow foam application", "Gentle hand wash", "Wheel cleaning", "Spot-free rinse"],
  },
  {
    icon: Sparkles,
    title: "Interior Detailing",
    description: "Refresh your vehicle interior with careful cleaning and detailing.",
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=900&q=80",
    features: ["Seat cleaning", "Dashboard cleaning", "Carpet vacuuming", "Interior finishing"],
  },
  {
    icon: ShieldCheck,
    title: "Ceramic Coating",
    description: "Add a protective layer to your vehicle's paintwork.",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    features: ["Paint preparation", "Surface treatment", "Gloss enhancement", "Paint protection"],
  },
  {
    icon: Brush,
    title: "Paint Polishing",
    description: "Improve your car's exterior appearance with professional polishing.",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=900&q=80",
    features: ["Paint inspection", "Surface polishing", "Gloss restoration", "Final inspection"],
  },
  {
    icon: Wind,
    title: "Engine Bay Cleaning",
    description: "Carefully clean the visible engine compartment using suitable methods.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    features: ["Dust removal", "Careful surface cleaning", "Detail finishing", "Visual inspection"],
  },
  {
    icon: Sparkles,
    title: "Full-Service Detailing",
    description: "Combine exterior and interior care for a complete vehicle refresh.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    features: ["Exterior wash", "Interior cleaning", "Wheel detailing", "Finishing touches"],
  },
];

function Services() {
  return (
    <main>
      <section className="bg-[#1D4ED8] px-5 py-24 text-center">
        <p className="font-bold uppercase tracking-[3px] text-cyan-300">Our Services</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-white md:text-6xl">
          Professional Care for Every Part of Your Car.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
          Discover our range of vehicle cleaning and detailing services designed to keep your car looking its best.
        </p>
      </section>

      <section className="bg-[#F8FAFC] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Explore Our Services"
            description="Choose the right care for your vehicle."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-56 w-full object-cover"
                />

                <div className="p-7">
                  <div className="mb-4 inline-flex rounded-xl bg-cyan-50 p-3 text-cyan-600">
                    <service.icon size={25} />
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">{service.title}</h2>
                  <p className="mt-3 leading-7 text-slate-500">{service.description}</p>

                  <div className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <p key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle size={16} className="text-cyan-500" />
                        {feature}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
