
import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";

const packages = [
  {
    name: "Express Exterior Wash",
    description: "A quick refresh for your vehicle.",
    prices: { Sedan: 5000, SUV: 6500, Truck: 8000 },
    features: ["Exterior foam wash", "Wheel cleaning", "Spot-free rinse", "Exterior drying"],
  },
  {
    name: "Full-Service Shine",
    description: "Complete exterior and interior care.",
    prices: { Sedan: 10000, SUV: 13000, Truck: 16000 },
    popular: true,
    features: ["Everything in Express", "Interior vacuuming", "Dashboard cleaning", "Window cleaning", "Interior finishing"],
  },
  {
    name: "Ultimate Ceramic Detail",
    description: "Premium detailing and paint protection.",
    prices: { Sedan: 45000, SUV: 55000, Truck: 65000 },
    features: ["Full-service wash", "Paint polishing", "Ceramic protection", "Premium finishing", "Final inspection"],
  },
];

type Vehicle = "Sedan" | "SUV" | "Truck";

function Pricing() {
  const [vehicle, setVehicle] = useState<Vehicle>("Sedan");

  return (
    <main>
      <section className="bg-[#1D4ED8] px-5 py-20 text-center">
        <p className="font-bold uppercase tracking-[3px] text-cyan-300">Simple Pricing</p>
        <h1 className="mt-4 text-4xl font-extrabold text-white md:text-6xl">
          Quality Care. Clear Prices.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
          Choose the package that suits your vehicle and cleaning needs.
        </p>
      </section>

      <section className="bg-[#F8FAFC] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Packages"
            title="Choose Your Wash Package"
            description="Our sample prices change depending on your vehicle type."
          />

          <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
            {(["Sedan", "SUV", "Truck"] as Vehicle[]).map((type) => (
              <button
                key={type}
                onClick={() => setVehicle(type)}
                className={`rounded-full px-7 py-3 font-bold transition ${
                  vehicle === type
                    ? "bg-blue-700 text-white shadow-lg"
                    : "bg-white text-slate-600 hover:bg-cyan-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-3">
            {packages.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl border bg-white p-8 shadow-sm ${
                  item.popular
                    ? "border-2 border-cyan-500 shadow-xl shadow-cyan-500/10"
                    : "border-slate-100"
                }`}
              >
                {item.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-5 py-2 text-xs font-bold text-white">
                    MOST POPULAR
                  </span>
                )}

                <h2 className="text-xl font-bold text-slate-900">{item.name}</h2>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="my-7">
                  <p className="text-sm text-slate-500">{vehicle} package</p>
                  <motion.p
                    key={`${item.name}-${vehicle}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-4xl font-extrabold text-blue-700"
                  >
                    ₦{item.prices[vehicle].toLocaleString("en-NG")}
                  </motion.p>
                </div>

                <div className="space-y-4 border-t border-slate-100 pt-6">
                  {item.features.map((feature) => (
                    <p key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                      <Check size={17} className="text-cyan-500" />
                      {feature}
                    </p>
                  ))}
                </div>

                <Button className="mt-9 w-full">
                  <a href="/contact" className="block w-full">Choose Package</a>
                </Button>
              </motion.article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-slate-500">
            Prices shown are demonstration prices. Confirm final business pricing before publishing.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Pricing;
