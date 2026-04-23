import { Shirt, Sparkles, Wind, Package, Footprints, Clock } from "lucide-react";

export default function Services() {
  return (
    <section id="layanan" className="bg-white py-24 px-6 md:px-20">
      
      {/* TITLE */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Layanan Kami
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          Pilih layanan laundry sesuai kebutuhan Anda.
        </p>
      </div>

      {/* CARDS */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Cuci Setrika */}
        <div className="bg-blue-50 p-8 rounded-3xl shadow-md hover:shadow-xl transition">
          <Shirt className="text-blue-900 mb-4" size={40} />
          <h3 className="text-2xl font-semibold text-blue-900 mb-2">
            Cuci + Setrika
          </h3>
          <p className="text-blue-700 mb-4">
            Dicuci bersih dan disetrika rapi siap pakai.
          </p>
          <span className="text-sm font-semibold text-white bg-blue-900 px-3 py-1 rounded-full">
            Express ⚡
          </span>
        </div>

        {/* Cuci Lipat */}
        <div className="bg-blue-50 p-8 rounded-3xl shadow-md hover:shadow-xl transition">
          <Wind className="text-blue-900 mb-4" size={40} />
          <h3 className="text-2xl font-semibold text-blue-900 mb-2">
            Cuci Lipat
          </h3>
          <p className="text-blue-700 mb-4">
            Dicuci bersih dan dikeringkan tanpa setrika.
          </p>
          <span className="text-sm font-semibold text-white bg-blue-900 px-3 py-1 rounded-full">
            Express ⚡
          </span>
        </div>

        {/* Setrika */}
        <div className="bg-blue-50 p-8 rounded-3xl shadow-md hover:shadow-xl transition">
          <Sparkles className="text-blue-900 mb-4" size={40} />
          <h3 className="text-2xl font-semibold text-blue-900 mb-2">
            Setrika
          </h3>
          <p className="text-blue-700 mb-4">
            Pakaian rapi, wangi, dan siap digunakan.
          </p>
          <span className="text-sm font-semibold text-white bg-blue-900 px-3 py-1 rounded-full">
            Express ⚡
          </span>
        </div>

        {/* Cuci Sepatu */}
        <div className="bg-blue-50 p-8 rounded-3xl shadow-md hover:shadow-xl transition">
          <Footprints className="text-blue-900 mb-4" size={40} />
          <h3 className="text-2xl font-semibold text-blue-900 mb-2">
            Cuci Sepatu
          </h3>
          <p className="text-blue-700 mb-4">
            Sepatu bersih maksimal tanpa merusak bahan.
          </p>
          <span className="text-sm font-semibold text-white bg-blue-900 px-3 py-1 rounded-full">
            Express ⚡
          </span>
        </div>

        {/* Pickup & Delivery */}
        <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl md:col-span-2">
          <Package className="mb-4" size={40} />
          <h3 className="text-2xl font-semibold mb-2">
            Pickup & Delivery
          </h3>
          <p className="text-blue-100">
            Tidak sempat keluar rumah? Kami siap jemput dan antar langsung ke lokasi Anda.
          </p>
        </div>

      </div>

      {/* JAM OPERASIONAL */}
      <div className="mt-20 max-w-4xl mx-auto">
        <div className="bg-linear-to-r from-blue-900 to-blue-800 text-white rounded-3xl p-10 shadow-2xl text-center">

          <div className="flex items-center justify-center gap-3 mb-6">
            <Clock size={30} />
            <h3 className="text-3xl font-bold">
              Jam Operasional
            </h3>
          </div>

          <div className="text-lg md:text-xl space-y-2">
            <p>
              Senin – Sabtu :
              <span className="font-semibold"> 08.00 – 17.00 WIB</span>
            </p>

            <p className="text-red-300 font-medium">
              Minggu : Tutup
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}