import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function Reservation() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("✅ Reservation sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.error(error);
        setStatus("❌ Failed to send reservation. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="reservation" className="bg-black py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <h2 className="text-5xl font-bold text-center text-white">
            Reserve Your Table
          </h2>

          <p className="text-center text-gray-400 mt-4 mb-14">
            Book your dining experience in seconds.
          </p>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="grid md:grid-cols-2 gap-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <input
              type="date"
              name="date"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <input
              type="time"
              name="time"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <select
              name="guests"
              required
              className="bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            >
              <option value="">Select Guests</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
              <option>5 Guests</option>
              <option>6+ Guests</option>
            </select>

            <textarea
              name="message"
              rows="5"
              placeholder="Special Requests"
              className="md:col-span-2 bg-neutral-900 p-4 rounded-xl border border-neutral-700 focus:border-yellow-400 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="md:col-span-2 bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Reserve Now"}
            </button>

          </form>

          {status && (
            <p className="text-center text-white mt-8 text-lg">
              {status}
            </p>
          )}

        </motion.div>

      </div>
    </section>
  );
}