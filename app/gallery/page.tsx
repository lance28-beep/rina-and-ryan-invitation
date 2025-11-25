import fs from "fs/promises"
import path from "path"
import Link from "next/link"
import MasonryGallery from "@/components/masonry-gallery"
import { GalleryQRSection } from "@/components/gallery-qr-section"
import { siteConfig } from "@/content/site"

// Generate on each request so newly added images in public/ appear without a rebuild
export const dynamic = "force-dynamic"

async function getImagesFrom(dir: string) {
  const abs = path.join(process.cwd(), "public", dir)
  try {
    const entries = await fs.readdir(abs, { withFileTypes: true })
    return entries
      .filter((e) => e.isFile())
      .map((e) => `/${dir}/${e.name}`)
      .filter((p) => p.match(/\.(jpe?g|png|webp|gif)$/i))
      .sort((a, b) => a.localeCompare(b))
  } catch {
    return []
  }
}

export default async function GalleryPage() {
  const [desktop, mobile, frontGallery] = await Promise.all([
    getImagesFrom("desktop-background"),
    getImagesFrom("mobile-background"),
    getImagesFrom("FrontGallery"),
  ])
  const images = [
    ...desktop.map((src) => ({ src, category: "desktop" as const })),
    ...mobile.map((src) => ({ src, category: "mobile" as const })),
    ...frontGallery.map((src) => ({ src, category: "front" as const })),
  ]
  const featureHashtag = siteConfig.snapShare?.hashtags?.[0] ?? "#RinaAndRyan2026"

  return (
    <main className="min-h-screen bg-[#F4F3F1] relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft gradient overlays with new color palette */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#D9969F]/25 via-[#D9969F]/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#D9969F]/25 via-[#D9969F]/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4F3F1]/40 via-transparent to-[#F4F3F1]/40" />
        
        {/* Floating decorative circles with new colors */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#D9969F]/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute top-20 right-16 w-24 h-24 bg-[#D9969F]/15 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-16 left-20 w-28 h-28 bg-[#D9969F]/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-24 right-12 w-20 h-20 bg-[#D9969F]/15 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#F4F3F1]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        {/* Decorative lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D9969F]/30 to-transparent" />
      </div>

      <section className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="text-center mb-6 sm:mb-8 md:mb-10 px-3 sm:px-4">
          {/* Decorative element above title */}
          <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
            <div className="w-8 sm:w-12 md:w-16 h-px bg-[#364E3E]/50" />
            <div className="w-1.5 h-1.5 bg-[#D9969F]/70 rounded-full" />
            <div className="w-1.5 h-1.5 bg-[#F1D1D4]/70 rounded-full" />
            <div className="w-1.5 h-1.5 bg-[#D9969F]/70 rounded-full" />
            <div className="w-8 sm:w-12 md:w-16 h-px bg-[#364E3E]/50" />
          </div>
          
          <h1 className="imperial-script-regular text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-[#364E3E] mb-2 sm:mb-3 md:mb-4 drop-shadow-lg">
            Gallery
          </h1>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-[#364E3E]/90 font-light max-w-xl mx-auto leading-relaxed px-2">
            A collection from our favorite moments
          </p>
          
          {/* Decorative element below subtitle */}
          <div className="flex items-center justify-center gap-2 mt-3 sm:mt-4">
            <div className="w-1.5 h-1.5 bg-[#D9969F]/70 rounded-full" />
            <div className="w-1.5 h-1.5 bg-[#F1D1D4]/70 rounded-full" />
            <div className="w-1.5 h-1.5 bg-[#D9969F]/70 rounded-full" />
          </div>
        </div>

        {images.length === 0 ? (
          <div className="text-center text-[#364E3E]/90">
            <p className="font-light">
              No images found. Add files to{" "}
              <code className="px-2 py-1 bg-[#F4F3F1]/80 rounded border border-[#364E3E]/30 text-[#364E3E]">
                public/desktop-background
              </code>{" "}
              ,{" "}
              <code className="px-2 py-1 bg-[#F4F3F1]/80 rounded border border-[#364E3E]/30 text-[#364E3E]">
                public/mobile-background
              </code>{" "}
              or{" "}
              <code className="px-2 py-1 bg-[#F4F3F1]/80 rounded border border-[#364E3E]/30 text-[#364E3E]">
                public/FrontGallery
              </code>
              .
            </p>
          </div>
        ) : (
          <MasonryGallery images={images} />
        )}

        {/* CTA Section */}
        <div className="mt-8 sm:mt-12 md:mt-16 text-center">
          <div className="bg-[#F4F3F1]/98 backdrop-blur-md rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border-2 border-[#D9969F]/50 max-w-2xl mx-auto shadow-[0_8px_32px_rgba(255,189,135,0.15)] hover:shadow-[0_12px_40px_rgba(255,189,135,0.25)] transition-all duration-300">
            {/* Corner accents */}
            <div className="relative">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#D9969F]/50 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#D9969F]/50 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#D9969F]/50 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#D9969F]/50 rounded-br-lg" />
              
              <h2 className="font-playfair text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#364E3E] mb-2 sm:mb-4 drop-shadow-md">
                Help us capture every smile!
              </h2>
              <p className="text-[#364E3E]/90 font-light text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-6 leading-relaxed px-2">
                Upload your snapshots and be part of our wedding album and be featured in this gallery.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#D9969F]/30 border-2 border-[#D9969F]/40 rounded-full text-[#364E3E] font-semibold text-xs sm:text-sm md:text-base shadow-md">
                  {featureHashtag}
                </span>
              </div>
              <Link
                href="/#snap-share"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[#D9969F] to-[#F1D1D4] text-white font-semibold text-xs sm:text-sm md:text-base rounded-full hover:from-[#D9969F]/90 hover:to-[#F1D1D4]/90 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Learn More About Sharing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


