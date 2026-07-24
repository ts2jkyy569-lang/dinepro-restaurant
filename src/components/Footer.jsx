import {
  FaFacebook,
  FaInstagram,
  FaXTwitter
} from "react-icons/fa6";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="
        bg-black
        border-t
        border-white/10
        py-12
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
        "
      >

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-8
          "
        >

          {/* Logo */}
          <h2 className="text-white text-3xl font-bold">
            Dine
            <span className="text-yellow-400">
              Pro
            </span>
          </h2>


          {/* Navigation */}
          <div className="flex gap-6 text-gray-400">

            <a
              href="#home"
              className="hover:text-yellow-400 transition"
            >
              Home
            </a>

            <a
              href="#menu"
              className="hover:text-yellow-400 transition"
            >
              Menu
            </a>

            <a
              href="#gallery"
              className="hover:text-yellow-400 transition"
            >
              Gallery
            </a>

            <a
              href="#contact"
              className="hover:text-yellow-400 transition"
            >
              Contact
            </a>

          </div>



          {/* Social Icons */}
          <div className="
            flex
            gap-5
            text-yellow-400
            text-2xl
          ">

            <FaFacebook
              className="
                cursor-pointer
                hover:scale-125
                transition
              "
            />

            <FaInstagram
              className="
                cursor-pointer
                hover:scale-125
                transition
              "
            />

            <FaXTwitter
              className="
                cursor-pointer
                hover:scale-125
                transition
              "
            />

          </div>


        </motion.div>



        {/* Bottom */}
        <div
          className="
            mt-10
            pt-6
            border-t
            border-white/10
          "
        >

          <p className="
            text-center
            text-gray-500
          ">
            © 2026 DinePro. All rights reserved.
          </p>

        </div>


      </div>

    </footer>
  );
}