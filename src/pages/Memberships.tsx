
import { motion } from "framer-motion";
import { Check, Crown, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Basic Club",
    price: "₦15,000",
    period: "/ month",
    description: "For regular car owners.",
    features: ["4 exterior washes monthly", "Priority booking", "Member-only offers"],
  },
  {
    name: "Premium Club",
    price: "₦30,000",
    period: "/ month",
    description: "For drivers who want more.",
    popular: true,
    features: ["Unlimited standard washes", "2 interior refreshes", "Priority service", "Exclusive discounts"],
  },
  {
    name: "Elite Club",
    price: "₦50,000",
    period: "/ month",
    description: "Extra care for your vehicle.",
    features: ["Unlimited standard washes", "4 interior refreshes", "Priority service", "Premium detailing discount", "Dedicated support"],
  },
];

function Memberships() {
  return (
    <main>
      <section className="bg-[#1D4ED8] px-5 py-24 text-center">
        <Crown className="mx-auto text-cyan-300" size={45} />
        <p className="mt-5 font-bold uppercase tracking-[3px] text-cyan-300">
          DamiClean Wash Club
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-white md:text-6xl">
          A Cleaner Car, Every Month.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
          Enjoy convenient monthly car care with membership packages designed around your needs.
        </p>
      </section>

      <section className="bg-[#F8FAFC] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Choose Your Membership
            </h2>
            <p className="mt-4 text-slate-500">
              Select the membership that works for you.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl border bg-white p-8 shadow-sm ${
                  plan.popular ? "border-2 border-cyan-500 shadow-xl" : "border-slate-100"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-5 py-2 text-xs font-bold text-white">
                    BEST VALUE
                  </span>
                )}

                <div className="mb-5 flex items-center gap-3">
                  <Star className="text-cyan-500" />
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                </div>

                <p className="text-sm text-slate-500">{plan.description}</p>

                <p className="mt-7 text-4xl font-extrabold text-blue-700">
                  {plan.price}
                  <span className="text-sm font-medium text-slate-400">{plan.period}</span>
                </p>

                <div className="my-8 space-y-4 border-t border-slate-100 pt-7">
                  {plan.features.map((feature) => (
                    <p key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                      <Check size={18} className="text-cyan-500" />
                      {feature}
                    </p>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-cyan-500"
                >
                  Join This Plan <ArrowRight size={17} />
                </Link>
              </motion.article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-slate-500">
            Membership prices and benefits are sample offers. Confirm actual terms before accepting subscriptions.
          </p>
        </div>
      </section>

      <section className="bg-[#0F172A] px-5 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Make Every Wash Count.
          </h2>
          <p className="mt-4 leading-7 text-slate-400">
            Contact us to learn more about joining the DamiClean Wash Club.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-4 font-bold text-white hover:bg-cyan-400"
          >
            Get Started <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}

export default Memberships;
