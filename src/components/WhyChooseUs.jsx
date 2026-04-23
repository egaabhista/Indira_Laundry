import { Package2, Shirt, Wallet, Star } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Package2 size={40} />,
      title: "Layanan Antar Jemput",
      desc: "Layanan antar jemput cepat & tepat waktu untuk kenyamanan Anda."
    },
    {
      icon: <Shirt size={40} />,
      title: "Hasil Bersih & Aman",
      desc: "Pakaian bersih, wangi, dan aman dengan proses higienis."
    },
    {
      icon: <Wallet size={40} />,
      title: "Harga Terjangkau",
      desc: "Harga transparan dan ramah di kantong tanpa biaya tersembunyi."
    },
    {
      icon: <Star size={40} />,
      title: "Dipercaya Pelanggan",
      desc: "Telah dipercaya oleh banyak pelanggan di Kota Malang."
    }
  ];

  return (
    <section className="px-6 md:px-20 py-24">
      
      {/* Rounded Blue Background */}
      <div className="max-w-7xl mx-auto bg-linear-to-r from-blue-900 via-blue-800 to-blue-600 rounded-3xl py-16 px-8 md:px-16">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Mengapa Pilih Kami?
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="bg-white/10
                         backdrop-blur-sm
                         p-10
                         rounded-2xl
                         border border-white/20
                         shadow-lg
                         hover:shadow-2xl
                         hover:-translate-y-2
                         transition-all duration-300
                         text-center"
            >
              <div className="text-white flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-white/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}