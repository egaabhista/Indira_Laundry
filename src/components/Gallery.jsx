import { useState } from "react"
import sepatuImg from "../assets/gallery3.jpeg"
import bajuImg from "../assets/gallery6.jpeg"
import nodaImg from "../assets/gallery5.jpeg"
import kirimImg from "../assets/gallery2.jpeg"
import banGulImg from "../assets/gallery8.jpeg"

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryItems = [
    { title: "Cuci Sepatu", image: sepatuImg },
    { title: "Dry Clean", image: bajuImg },
    { title: "Treatment Noda", image: nodaImg },
    { title: "Cuci Bantal & Guling", image: banGulImg },
    { title: "Layanan Antar Jemput", image: kirimImg },
  ]

  return (
    <section className="bg-white py-16 md:py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-bold text-blue-900 text-center mb-4">
          Galeri Indira Laundry
        </h2>

        <p className="text-center text-gray-600 mb-10 md:mb-12 text-sm md:text-base">
          Hasil nyata dan layanan terbaik dari Indira Laundry.
        </p>

        {/* Custom Grid 3 atas 2 bawah */}
        <div className="grid gap-6 md:grid-cols-6">

          {galleryItems.map((item, index) => {

            let colSpanClass = "md:col-span-2" // default untuk 3 atas

            // Item ke-4 dan 5 (bawah)
            if (index === 3) colSpanClass = "md:col-span-2 md:col-start-2"
            if (index === 4) colSpanClass = "md:col-span-2"

            return (
              <div
                key={index}
                onClick={() => setSelectedImage(item)}
                className={`cursor-pointer group relative overflow-hidden rounded-2xl shadow-md md:shadow-lg ${colSpanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 md:h-72 object-cover transform group-hover:scale-110 transition duration-500"
                />

                {/* Overlay Desktop */}
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 md:group-hover:opacity-100 transition duration-500 hidden md:flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">
                    {item.title}
                  </p>
                </div>

                {/* Caption Mobile */}
                <div className="md:hidden bg-white py-3 text-center">
                  <p className="text-blue-900 font-semibold text-sm">
                    {item.title}
                  </p>
                </div>

              </div>
            )
          })}

        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        >
          <div className="relative max-w-4xl w-full">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-white text-center mt-4 font-semibold">
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}