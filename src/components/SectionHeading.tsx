
import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  center?: boolean;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 max-w-2xl ${
        center ? "mx-auto text-center" : "text-left"
      }`}
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-cyan-600">
        {eyebrow}
      </p>

      <h2 className="mb-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
        {title}
      </h2>

      <p className="text-base leading-7 text-slate-500">
        {description}
      </p>
    </motion.div>
  );
}

export default SectionHeading;
