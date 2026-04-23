import waIcon from "../assets/wa.png";

export default function FloatingWA() {
  return (
    <a
      href="https://wa.me/6281333319500"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-6 right-6 z-50
        bg-green-500 hover:bg-green-600
        text-white
        w-16 h-16
        rounded-full
        flex items-center justify-center
        shadow-xl
        transition-transform duration-300
        hover:scale-110
      "
      aria-label="Chat WhatsApp"
    >
      <img
        src={waIcon}
        alt="WhatsApp"
        className="w-8 h-8 object-contain"
      />
    </a>
  )
}
