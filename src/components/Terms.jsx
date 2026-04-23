export default function Terms() {
  return (
    <section id="terms" className="bg-gray-50 py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-4">
          Syarat & Ketentuan
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Mohon membaca dengan seksama sebelum menggunakan layanan Indira Laundry.
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 space-y-10">

          {/* Ketentuan Umum */}
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-blue-800">
              Ketentuan Umum
            </h3>

            <ul className="list-disc pl-6 space-y-2">
              <li>
                Laundry kiloan diperuntukkan bagi pakaian sehari-hari yang dapat dicuci secara massal menggunakan mesin.
              </li>
              <li>
                Pelanggan wajib memberitahukan kepada petugas apabila terdapat pakaian dengan risiko luntur, payet, bahan mudah robek, atau memerlukan pencucian khusus.
              </li>
              <li>
                Kerusakan akibat sifat bahan seperti luntur, susut, atau perubahan tekstur bukan menjadi tanggung jawab pihak laundry apabila tidak diinformasikan sebelumnya.
              </li>
              <li>
                Pihak laundry hanya bertanggung jawab atas kerusakan yang terbukti akibat kelalaian petugas.
              </li>
            </ul>
          </div>

          {/* Box Warning */}
          <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
            <p className="text-red-700 font-semibold">
              PERHATIAN:
            </p>
            <p className="text-red-700 mt-2">
              Indira Express Laundry tidak bertanggung jawab atas pakaian yang luntur,
              menyusut, atau rusak akibat karakter bahan yang tidak disampaikan
              sebelumnya oleh pelanggan.
            </p>
          </div>

          {/* Pengembalian Barang */}
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-blue-800">
              Pengembalian Barang & Barang Tertinggal
            </h3>

            <ul className="list-disc pl-6 space-y-2">
              <li>
                Pelanggan diwajibkan memeriksa isi kantong pakaian sebelum diserahkan.
              </li>
              <li>
                Pihak laundry akan mengembalikan barang yang ditemukan di dalam saku.
              </li>
              <li>
                Kami tidak bertanggung jawab atas kehilangan atau kerusakan barang yang tertinggal di dalam pakaian.
              </li>
            </ul>
          </div>

          {/* Klaim */}
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-blue-800">
              Klaim & Kompensasi
            </h3>

            <ul className="list-disc pl-6 space-y-2">
              <li>
                Komplain wajib disampaikan maksimal 1x24 jam setelah pakaian diterima.
              </li>
              <li>
                Penggantian barang hilang atau rusak maksimal sebesar 5 (lima) kali biaya laundry.
              </li>
            </ul>
          </div>

          <div className="text-center pt-6 border-t">
            <p className="font-semibold text-blue-900">
              Dengan menggunakan layanan kami, pelanggan dianggap telah membaca,
              memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
