import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de",
  "https://images.unsplash.com/photo-1515669097368-22e68427d265",
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="gallery"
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
            Restaurant Gallery
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Experience the atmosphere, elegance, and unforgettable moments.
          </p>

        </motion.div>


        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {images.map((image, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-3xl shadow-xl cursor-pointer"
              onClick={() => setSelected(image)}
            >

              <img
                src={image}
                alt={`Luxury restaurant view ${index + 1}`}
                className="
                  w-full
                  h-72
                  object-cover
                  transition
                  duration-500
                  hover:scale-110
                "
              />

            </motion.div>

          ))}

        </div>


        {/* Image Preview */}
        <AnimatePresence>

          {selected && (

            <motion.div
              className="
                fixed
                inset-0
                bg-black/95
                flex
                items-center
                justify-center
                z-[100]
                p-6
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >

              <motion.img
                src={selected}
                alt="Selected restaurant preview"
                className="
                  max-w-[95%]
                  max-h-[90%]
                  rounded-3xl
                  shadow-2xl
                "
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.7 }}
                transition={{ duration: 0.3 }}
              />

            </motion.div>

          )}

        </AnimatePresence>


      </div>

    </section>
  );
}