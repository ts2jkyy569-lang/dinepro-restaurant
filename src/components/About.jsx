import { motion } from "framer-motion";
import { FaAward, FaUsers, FaUtensils } from "react-icons/fa";
import aboutImage from "../assets/images/about.webp";

export default function About() {
  const stats = [
    {
      icon: <FaAward />,
      number: "15+",
      label: "Years of Excellence",
    },
    {
      icon: <FaUsers />,
      number: "5,000+",
      label: "Happy Guests",
    },
    {
      icon: <FaUtensils />,
      number: "80+",
      label: "Signature Dishes",
    },
  ];

  return (
    <section
      id="about"
      className="bg-neutral-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-yellow-400 uppercase tracking-[6px] font-semibold">
            ABOUT DINEPRO
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
            Luxury Dining
            <br />
            Crafted With Passion
          </h2>

          <p className="text-gray-400 text-lg leading-8 mt-8">
            Welcome to DinePro, where exceptional cuisine meets elegant
            hospitality. Every meal is carefully prepared using premium
            ingredients, combining traditional recipes with modern culinary
            creativity to create an unforgettable dining experience.
          </p>

          <p className="text-gray-400 text-lg leading-8 mt-6">
            Whether you're celebrating a special occasion, enjoying a family
            dinner, or meeting friends, our warm atmosphere and professional
            service ensure every visit becomes a memorable experience.
          </p>

          <button className="mt-10 px-8 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition duration-300 hover:scale-105 shadow-lg">
            Explore Our Story →
          </button>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={aboutImage}
            alt="Luxury Restaurant"
            className="rounded-3xl shadow-2xl object-cover w-full h-[420px]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

            {stats.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{ duration: 0.3 }}
                className="bg-neutral-900 rounded-2xl p-6 text-center border border-neutral-800 hover:border-yellow-400"
              >
                <div className="text-yellow-400 text-4xl flex justify-center mb-4">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-bold">
                  {item.number}
                </h3>

                <p className="text-gray-400 mt-2">
                  {item.label}
                </p>
              </motion.div>
            ))}

          </div>
        </motion.div>

      </div>
    </section>
  );
}