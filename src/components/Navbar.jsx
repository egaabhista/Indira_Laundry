import { useEffect, useState } from "react"
import logo from "../assets/logo.png"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setIsOpen(false) // auto close saat scroll
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 🔥 Smooth Scroll Handler (Lenis)
  const handleScrollTo = (id) => {
    const element = document.querySelector(id)

    if (element && window.lenis) {
      window.lenis.scrollTo(element, {
        offset: -80,   // supaya tidak ketutup navbar
        duration: 1.2, // durasi smooth scroll
      })
    }

    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50
      transition-all duration-300
      ${
        isScrolled
          ? "bg-blue-900 shadow-lg"
          : "bg-linear-to-b from-blue-900/90 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-3">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Indira Laundry"
            className="h-12 w-auto"
          />
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-10 font-medium text-white">
          <li>
            <button onClick={() => handleScrollTo("#home")} className="hover:text-blue-300 transition">
              Home
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollTo("#layanan")} className="hover:text-blue-300 transition">
              Layanan
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollTo("#terms")} className="hover:text-blue-300 transition">
              Syarat & Ketentuan
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollTo("#kontak")} className="hover:text-blue-300 transition">
              Kontak
            </button>
          </li>
        </ul>

        {/* HAMBURGER */}
        <div
          className="md:hidden text-3xl cursor-pointer text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        bg-blue-900 text-white`}
      >
        <div className="flex flex-col px-6 py-4 font-medium">

          <button
            onClick={() => handleScrollTo("#home")}
            className="py-4 border-b border-white/20 text-left"
          >
            Home
          </button>

          <button
            onClick={() => handleScrollTo("#layanan")}
            className="py-4 border-b border-white/20 text-left"
          >
            Layanan
          </button>

          <button
            onClick={() => handleScrollTo("#terms")}
            className="py-4 border-b border-white/20 text-left"
          >
            Syarat & Ketentuan
          </button>

          <button
            onClick={() => handleScrollTo("#kontak")}
            className="py-4 text-left"
          >
            Kontak
          </button>

        </div>
      </div>
    </nav>
  )
}
