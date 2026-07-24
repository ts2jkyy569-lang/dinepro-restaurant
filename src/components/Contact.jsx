import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

import { motion } from "framer-motion";
import OpeningHours from "./OpeningHours";

export default function Contact() {
  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Address",
      text: (
        <>
          123 Restaurant Street
          <br />
          New York, NY
        </>
      )
    },
    {
      icon: FaPhoneAlt,
      title: "Phone",
      text: "+1 (555) 123-4567"
    },
    {
      icon: FaEnvelope,
      title: "Email",
      text: "hello@dinepro.com"
    }
  ];


  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-black via-neutral-950 to-black py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">


        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Contact Us
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Reserve your table or get in touch with our team.
          </p>

        </motion.div>



        {/* Contact Area */}
        <div className="grid lg:grid-cols-2 gap-10 mt-14">


          {/* Cards */}
          <div className="grid md:grid-cols-3 lg:grid-cols-1 gap-8">

            {contactInfo.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15
                  }}
                  whileHover={{ y: -8 }}
                  className="
                    bg-neutral-900
                    p-8
                    rounded-3xl
                    shadow-xl
                    border
                    border-white/10
                    hover:border-yellow-400/50
                    text-center
                    transition
                  "
                >

                  <Icon className="text-yellow-400 text-4xl mx-auto mb-4" />


                  <h3 className="text-white text-2xl font-bold">
                    {item.title}
                  </h3>


                  <p className="text-gray-400 mt-3">
                    {item.text}
                  </p>


                </motion.div>
              );

            })}

          </div>



          {/* Opening Hours */}
          <OpeningHours />


        </div>



        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            mt-16
            rounded-3xl
            overflow-hidden
            shadow-2xl
            border
            border-white/10
          "
        >

          <iframe
            title="Restaurant Location"
            src="https://www.google.com/maps?q=Times+Square,+New+York&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />

        </motion.div>


      </div>

    </section>
  );
}