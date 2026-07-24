import { useState } from "react";
import menu from "../data/menu";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const categories = [
  "All",
  "Main",
  "Seafood",
  "Burger",
  "Dessert"
];

export default function Menu() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? menu
      : menu.filter((item) => item.category === selected);

  return (
    <section
      id="menu"
      className="bg-gradient-to-b from-black via-neutral-950 to-black py-24"
    >
      <div className="container mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Our Signature Menu
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Fresh ingredients. Premium taste. Unforgettable dining.
          </p>
        </motion.div>


        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-12 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`
                px-6 py-3 rounded-full font-medium transition-all duration-300
                ${
                  selected === cat
                    ? "bg-yellow-400 text-black scale-105"
                    : "bg-neutral-800 text-white hover:bg-yellow-400 hover:text-black"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>


        {/* Food Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filtered.map((item) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="
                bg-neutral-900
                rounded-3xl
                overflow-hidden
                shadow-xl
                border
                border-white/10
                hover:border-yellow-400/50
                transition
              "
            >

              {/* Food Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.name} restaurant dish`}
                  className="
                    w-full
                    h-64
                    object-cover
                    transition
                    duration-500
                    hover:scale-110
                  "
                />
              </div>


              {/* Content */}
              <div className="p-6">

                <div className="flex justify-between items-start gap-4">

                  <h3 className="text-2xl font-bold text-white">
                    {item.name}
                  </h3>

                  <span className="text-yellow-400 font-bold whitespace-nowrap">
                    {item.price}
                  </span>

                </div>


                <p className="text-gray-400 mt-4">
                  {item.description}
                </p>


                {/* Rating */}
                <div className="flex gap-1 mt-5 text-yellow-400">

                  {[...Array(item.rating)].map((_, i) => (
                    <FaStar key={i}/>
                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}