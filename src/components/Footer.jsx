import { Instagram, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="kontak"
      className="bg-linear-to-b from-blue-950 via-blue-900 to-blue-950 text-white px-6 md:px-20 pt-20 pb-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-14">

          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-bold mb-5 tracking-wide">
              Indira Express Laundry
            </h2>
            <p className="text-blue-200 leading-relaxed text-base">
              Solusi laundry terpercaya di Kota Malang.
              Bersih, wangi, cepat, dan tepat waktu.
              Kami siap antar jemput langsung ke rumah Anda.
            </p>
            <div className="w-16 h-1 bg-blue-500 mt-6 rounded-full"></div>
          </div>

          {/* KONTAK */}
          <div>
            <h3 className="text-xl font-semibold mb-6 tracking-wide">
              Hubungi Kami
            </h3>

            <div className="space-y-5">

              <a
                href="https://www.instagram.com/indiraexpresslaundry/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition"
              >
                <div className="bg-blue-800 p-3 rounded-full group-hover:bg-pink-500 transition">
                  <Instagram size={18} />
                </div>
                <span className="group-hover:text-pink-400 transition">
                  @indiraexpresslaundry
                </span>
              </a>

              <a
                href="https://wa.me/6281333319500"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition"
              >
                <div className="bg-blue-800 p-3 rounded-full group-hover:bg-green-500 transition">
                  <Phone size={18} />
                </div>
                <span className="group-hover:text-green-400 transition">
                  0813-3331-9500
                </span>
              </a>

              <a
                href="https://maps.app.goo.gl/daoFYYYsGKQbjLKT7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group transition"
              >
                <div className="bg-blue-800 p-3 rounded-full group-hover:bg-yellow-400 transition">
                  <MapPin size={18} />
                </div>
                <span className="group-hover:text-yellow-300 transition">
                  Lihat Lokasi di Maps
                </span>
              </a>

            </div>
          </div>

          {/* JAM OPERASIONAL */}
          <div>
            <h3 className="text-xl font-semibold mb-6 tracking-wide flex items-center gap-2">
              <Clock size={20} />
              Jam Operasional
            </h3>

            <div className="space-y-2 text-blue-200">
              <p>Senin – Sabtu</p>
              <p className="text-white font-semibold">
                08.00 – 17.00 WIB
              </p>
              <p className="text-red-400 mt-2">
                Minggu : Tutup
              </p>
            </div>
          </div>

          {/* MAPS */}
          <div>
            <h3 className="text-xl font-semibold mb-6 tracking-wide">
              Lokasi Kami
            </h3>

            <div className="rounded-2xl overflow-hidden shadow-2xl border border-blue-800 hover:scale-105 transition duration-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1184.063823930625!2d112.64546883407372!3d-8.00521576689071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd62785aa7fc109%3A0x3006ee772520317f!2sIndira%20Express%20Laundry%20Malang%20%7C%20Antar%20Jemput!5e1!3m2!1sid!2sid!4v1770881282171!5m2!1sid!2sid"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-blue-800 mt-16 pt-8 text-center text-blue-300 text-sm">
          © {new Date().getFullYear()} Indira Express Laundry.
        </div>

      </div>
    </footer>
  );
}