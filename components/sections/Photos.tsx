"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { Lightbox } from "@/components/ui/Lightbox";
import { Camera } from "lucide-react";

// Placeholder photos - replace with your actual photos
const photos = [
  { src: "/images/photos/photo-1.jpg", alt: "Photo 1" },
  { src: "/images/photos/photo-2.jpg", alt: "Photo 2" },
  { src: "/images/photos/photo-3.jpg", alt: "Photo 3" },
  { src: "/images/photos/photo-4.jpg", alt: "Photo 4" },
  { src: "/images/photos/photo-5.jpg", alt: "Photo 5" },
  { src: "/images/photos/photo-6.jpg", alt: "Photo 6" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.21, 0.47, 0.32, 0.98] as any,
    },
  },
};

export function Photos() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % photos.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <section id="photos" className="relative bg-gray-900 py-24 lg:py-32">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn>
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Life Beyond <span className="gradient-text">Code</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
              A glimpse into my adventures, hobbies, and memorable moments
            </p>
            <div className="mt-6 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />
          </div>
        </FadeIn>

        {/* Photo Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {photos.map((photo, index) => (
            <motion.button
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-800 bg-gray-800/50"
            >
              {/* Placeholder gradient - will be replaced with actual images */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/40 via-indigo-600/40 to-violet-600/40" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-purple-600/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Camera icon and text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                <div className="rounded-full bg-white/10 p-4 backdrop-blur-sm mb-3">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <span className="text-white font-medium">View Photo</span>
              </div>

              {/* Gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300 group-hover:border-purple-500/50" />

              {/* Uncomment when you have actual images */}
              {/*
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              */}
            </motion.button>
          ))}
        </motion.div>

        {/* Note about photos */}
        <FadeIn delay={0.4}>
          <p className="mt-8 text-center text-sm text-gray-500">
            Add your photos to <code className="px-2 py-1 rounded bg-gray-800 text-gray-400">public/images/photos/</code>
          </p>
        </FadeIn>
      </div>

      <Lightbox
        images={photos}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </section>
  );
}
