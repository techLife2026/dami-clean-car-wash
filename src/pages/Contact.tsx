
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log("Booking request:", form);
    setSubmitted(true);
  }

  return (
    <main>
      <section className="bg-[#1D4ED8] px-5 py-20 text-center">
        <p className="font-bold uppercase tracking-[3px] text-cyan-300">
          Get In Touch
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-white md:text-6xl">
          Let's Get Your Car Looking Great.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
          Have a question or ready to book? Send us a message and let us help.
        </p>
      </section>

      <section className="bg-[#F8FAFC] px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          {/* Contact Information */}
          <div>
            <SectionHeading
              eyebrow="Contact DamiClean"
              title="We're Here to Help"
              description="Get in touch with our team for bookings, questions, and service enquiries."
              center={false}
            />

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                  <MapPin size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Our Location</h3>
                  <p className="mt-2 text-sm text-slate-500">Your business address</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                  <Phone size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone Number</h3>
                  <p className="mt-2 text-sm text-slate-500">Your business phone number</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                  <Mail size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Email Address</h3>
                  <p className="mt-2 text-sm text-slate-500">Your business email address</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600">
                  <Clock size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Opening Hours</h3>
                  <p className="mt-2 text-sm text-slate-500">Monday – Saturday: 8:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <motion.form
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-7 shadow-lg md:p-10"
          >
            {submitted ? (
              <div className="py-16 text-center">
                <CheckCircle size={55} className="mx-auto text-cyan-500" />
                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  Request Received!
                </h2>
                <p className="mt-3 text-slate-500">
                  This is a demo confirmation. Your request has not been sent to a business account yet.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 font-bold text-blue-700"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <h2 className="mb-2 text-2xl font-extrabold text-slate-900">
                  Book Your Wash
                </h2>
                <p className="mb-8 text-sm text-slate-500">
                  Fill in the details below to make a booking request.
                </p>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Vehicle Type
                    </label>
                    <select
                      required
                      name="vehicle"
                      value={form.vehicle}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                    >
                      <option value="">Select vehicle</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Truck">Truck</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Service Required
                    </label>
                    <select
                      required
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                    >
                      <option value="">Choose a service</option>
                      <option value="Exterior Foam Wash">Exterior Foam Wash</option>
                      <option value="Interior Detailing">Interior Detailing</option>
                      <option value="Full-Service Wash">Full-Service Wash</option>
                      <option value="Ceramic Coating">Ceramic Coating</option>
                      <option value="Paint Polishing">Paint Polishing</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us anything else we should know..."
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-4 font-bold text-white transition hover:bg-blue-700 active:scale-95"
                  >
                    Send Booking Request <Send size={18} />
                  </button>
                </div>
              </>
            )}
          </motion.form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
