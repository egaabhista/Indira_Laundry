import { MessageCircle, Truck, WashingMachine, Home, ArrowBigRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <MessageCircle size={32} />,
      title: "Pesan",
      desc: "Hubungi kami & jadwalkan penjemputan.",
    },
    {
      icon: <Truck size={32} />,
      title: "Jemput",
      desc: "Tim kami datang sesuai waktu yang disepakati.",
    },
    {
      icon: <WashingMachine size={32} />,
      title: "Proses",
      desc: "Dicuci, dikeringkan & disetrika dengan quality check.",
    },
    {
      icon: <Home size={32} />,
      title: "Antar",
      desc: "Cucian diantar kembali dalam kondisi rapi & wangi.",
    },
  ];

  return (
    <section className="py-28 px-6 md:px-20 bg-linear-to-b from-white to-blue-50">
      
      {/* TITLE */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Alur Layanan
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          Mudah, cepat, dan tanpa ribet.
        </p>
      </div>

      {/* BIG PREMIUM BOX */}
      <div className="max-w-6xl mx-auto 
                      bg-linear-to-r from-blue-900 via-blue-800 to-blue-600
                      rounded-3xl 
                      p-10 md:p-16 
                      shadow-2xl">

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {steps.map((step, index) => (
            <div key={index} className="flex items-center">

              {/* STEP CONTENT */}
              <div className="flex flex-col items-center text-center max-w-xs text-white group">

                {/* CIRCLE */}
                <div className="w-28 h-28 rounded-full 
                                bg-white text-blue-800
                                flex items-center justify-center
                                shadow-xl
                                transition-all duration-500
                                group-hover:scale-110 group-hover:shadow-2xl">
                  {step.icon}
                </div>

                {/* TITLE */}
                <h3 className="mt-6 text-xl font-semibold tracking-wide">
                  {step.title}
                </h3>

                {/* DESC */}
                <p className="mt-3 text-blue-100 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* ARROW (desktop only) */}
              {index !== steps.length - 1 && (
                <ArrowBigRight
                  className="hidden md:block text-white"
                  size={60}
                />
              )}

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
