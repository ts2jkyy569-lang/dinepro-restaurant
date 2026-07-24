import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = "15551234567"; // Replace with the restaurant's WhatsApp number

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 z-50"
    >
      <FaWhatsapp size={32} />
    </a>
  );
}