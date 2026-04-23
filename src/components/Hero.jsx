import heroBg from "../assets/hero_bg.png";

export default function Hero() {
  return (
    
    <section id="home" className="relative min-h-screen overflow-hidden font-sans">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-950/80 via-blue-900/70 to-blue-800/60" />

      {/* TRANSISI KE PUTIH */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-linear-to-b from-transparent to-white pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen flex items-center px-6 md:px-20">

        <div className="max-w-3xl
          bg-white/10 backdrop-blur-2xl
          border border-white/20
          shadow-2xl
          rounded-3xl
          p-10 md:p-14">

          {/* JUDUL BESAR */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-white">
            Laundry Antar Jemput Malang
          </h1>

          {/* SUB HEADLINE (LEBIH KECIL) */}
          <p className="text-xl md:text-2xl font-semibold text-blue-200 mb-6">
            Cucian Anda, Prioritas Kami.
          </p>

          {/* DESKRIPSI */}
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed max-w-2xl mb-8">
            Tidak perlu repot lagi mengurus cucian. Indira Laundry hadir
            dengan layanan antar jemput, hasil bersih wangi,
            dan harga ramah di kantong.
          </p>
        </div>
      </div>
    </section>
  );
}
