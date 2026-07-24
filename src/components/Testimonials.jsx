import reviews from "../data/reviews";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-gradient-to-b from-black via-neutral-950 to-black py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >

          <h2 className="text-5xl md:text-6xl font-bold text-white">
            What Our Guests Say
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Discover why guests keep coming back for unforgettable dining experiences.
          </p>

        </motion.div>


        {/* Reviews */}
        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {reviews.map((review, index) => (

            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15
              }}
              whileHover={{ y: -10 }}
              className="
                bg-neutral-900
                rounded-3xl
                p-8
                shadow-xl
                border
                border-white/10
                hover:border-yellow-400/50
                transition
              "
            >

              {/* Profile */}
              <img
                src={review.image}
                alt={`${review.name} profile`}
                className="
                  w-24
                  h-24
                  rounded-full
                  mx-auto
                  object-cover
                  border-4
                  border-yellow-400
                "
              />


              <h3 className="text-white text-xl font-bold text-center mt-5">
                {review.name}
              </h3>


              <p className="text-yellow-400 text-center">
                {review.role}
              </p>


              {/* Stars */}
              <div className="flex justify-center mt-4 text-yellow-400 gap-1">

                {[...Array(review.rating)].map((_, index) => (
                  <FaStar key={index} />
                ))}

              </div>


              {/* Review */}
              <p className="text-gray-400 mt-6 text-center italic leading-relaxed">
                "{review.review}"
              </p>


            </motion.div>

          ))}

        </div>


      </div>

    </section>
  );
}