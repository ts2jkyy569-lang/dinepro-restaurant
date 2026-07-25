import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import heroImage from "../assets/images/hero.webp"; // Ensure you have a hero image in the specified path

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Luxury restaurant dining area"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block uppercase tracking-[8px] text-yellow-400 text-sm md:text-base font-semibold"
        >
          Welcome to DinePro
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight"
        >
          Fine Dining
          <br />
          <span className="text-yellow-400">
            Redefined
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-3xl mx-auto text-gray-300 text-lg md:text-xl leading-8"
        >
          Discover exceptional cuisine crafted with fresh ingredients,
          world-class chefs, and elegant surroundings that transform every
          meal into an unforgettable experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-5"
        >
          <a
            href="#reservation"
            className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 hover:scale-105 transition duration-300"
          >
            Reserve a Table
          </a>

          <a
            href="#menu"
            className="border-2 border-white px-8 py-4 rounded-full text-white hover:bg-white hover:text-black transition duration-300"
          >
            Explore Menu
          </a>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
      >
        <FaArrowDown className="animate-bounce text-2xl" />
      </motion.a>
    </section>
  );
}