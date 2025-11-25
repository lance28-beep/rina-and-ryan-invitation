"use client"

import { useEffect, useState, useMemo } from "react"
import { motion } from "motion/react"
import { siteConfig } from "@/content/site"

const desktopImages = [
    "/mobile/couple (1).jpeg",
    "/mobile/couple (2).jpeg",
    "/mobile/couple (3).jpeg",
    "/mobile/couple (4).jpeg",
    "/mobile/couple (5).jpeg",
    "/mobile/couple (6).jpeg",
    "/mobile/couple (7).jpeg",

]

const mobileImages = [
  "/mobile-background/couple (1).jpg",
  "/mobile-background/couple (4).jpg",
  "/mobile-background/couple (3).jpg",
  "/mobile-background/couple (2).jpg",
    "/mobile-background/couple (3).jpeg",
    "/mobile-background/couple (4).jpeg",
    "/mobile-background/couple (5).jpeg",
    "/mobile-background/couple (6).jpeg",
    "/mobile-background/couple (7).jpeg",
    "/mobile-background/couple (8).jpeg",
    "/mobile-background/couple (9).jpeg",
    "/mobile-background/couple (10).jpeg",
    "/mobile-background/couple (11).jpeg",
    "/mobile-background/couple (12).jpeg",
    "/mobile-background/couple (13).jpeg",
    "/mobile-background/couple (14).jpeg",
    "/mobile-background/couple (15).jpeg",
    "/mobile-background/couple (16).jpeg",
    "/mobile-background/couple (17).jpeg",
    "/mobile-background/couple (18).jpeg",
    "/mobile-background/couple (19).jpeg",
]

const SHOW_BUTTERFLIES = false

type CountdownTime = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [timeUntil, setTimeUntil] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const ceremonyVenue = siteConfig.ceremony.venue
  const ceremonyLocation = siteConfig.ceremony.location
  const heroTagline = siteConfig.wedding.tagline
  const announcementPalette = {
    parchment: "#F4F3F1",
    blush: "#F1D1D4",
    rose: "#D9969F",
    sage: "#839772",
    pine: "#364E3E",
  }
  const targetDate = useMemo(() => new Date("2026-05-16T00:00:00"), [])

  // Detect screen size and update isMobile state
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768) // md breakpoint
    }
    
    // Check on mount
    checkScreenSize()
    
    // Listen for resize events
    window.addEventListener('resize', checkScreenSize)
    
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Get the appropriate image array based on screen size
  const backgroundImages = useMemo(() => {
    return isMobile ? mobileImages : desktopImages
  }, [isMobile])

  // Preload images progressively - show first image immediately
  useEffect(() => {
    setImagesLoaded(false)
    setCurrentImageIndex(0)
    
    // Load first image with priority to show it immediately
    const firstImg = new Image()
    firstImg.src = backgroundImages[0]
    firstImg.onload = () => {
      setImagesLoaded(true) // Show first image immediately
    }
    
    // Then preload a small lookahead set in background (avoid preloading all)
    setTimeout(() => {
      if (typeof navigator !== 'undefined' && (navigator as any).connection?.saveData) return
      backgroundImages.slice(1, 3).forEach((src) => {
        const img = new Image()
        img.decoding = 'async'
        img.loading = 'lazy' as any
        img.src = src
      })
    }, 200)
  }, [backgroundImages])

  useEffect(() => {
    if (!imagesLoaded) return
    
    const imageTimer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(imageTimer)
  }, [imagesLoaded, backgroundImages])

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      if (distance <= 0) {
        setTimeUntil({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeUntil({ days, hours, minutes, seconds })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [])

  return (
    <section id="home" className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F4F3F1]">
      <div className="absolute inset-0 w-full h-full">
        {imagesLoaded && backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url('${image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fff1e0] via-[#fff1e0]/40 to-transparent" />
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `radial-gradient(circle at top, ${announcementPalette.blush}AA, ${announcementPalette.pine}F2)`,
            backdropFilter: "blur(8px)",
          }}
        />
      </div>

      {SHOW_BUTTERFLIES && (
        <>
          {/* Realistic Butterflies flying in lower part near flowers */}
          <style jsx>{`
            @keyframes flutter {
              0% { transform: rotateX(0deg); }
              50% { transform: rotateX(75deg); }
              100% { transform: rotateX(0deg); }
            }
            
            @keyframes flutter-left {
              0% { transform: rotateX(0deg) rotateY(2deg); }
              50% { transform: rotateX(70deg) rotateY(5deg); }
              100% { transform: rotateX(0deg) rotateY(2deg); }
            }
            
            @keyframes flutter-right {
              0% { transform: rotateX(0deg) rotateY(-2deg); }
              50% { transform: rotateX(70deg) rotateY(-5deg); }
              100% { transform: rotateX(0deg) rotateY(-2deg); }
            }
            
            .butterfly-wing {
              transform-origin: 50% 50%;
            }
            
            .butterfly-wing-left {
              animation: flutter-left 180ms ease-in-out infinite;
            }
            
            .butterfly-wing-right {
              animation: flutter-right 180ms ease-in-out infinite;
              animation-delay: 90ms;
            }
          `}</style>

          {/* Butterfly 1 - Flying at CTA button level */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{ 
              perspective: '1000px',
              bottom: '15%',
              left: 0,
              width: '100%',
            }}
            initial={{ x: '5%', y: 0 }}
            animate={{
              x: ['5%', '15%', '30%', '50%', '70%', '85%', '75%', '55%', '30%', '10%', '5%'],
              y: [0, 15, 8, -5, 12, 5, 18, 10, -8, 5, 0],
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: [0.45, 0.05, 0.55, 0.95], // Custom cubic bezier for smooth, natural motion
            }}
          >
            <motion.div
              animate={{
                rotate: [0, 8, 12, 5, -3, -8, -5, 2, 10, 6, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                width="60"
                height="60"
                viewBox="0 0 120 120"
                className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
              >
                {/* Left Wing */}
                <g className="butterfly-wing butterfly-wing-left">
                  <path
                    d="M 60 60 Q 35 50 25 35 Q 18 25 20 18 Q 25 10 32 15 Q 40 20 45 30 Q 52 45 60 60"
                    fill="#D9969F"
                    opacity="0.95"
                  />
                  <path
                    d="M 60 60 Q 40 55 32 45 Q 28 38 30 32 Q 33 28 38 32 Q 43 36 48 45 Q 55 52 60 60"
                    fill="#F1D1D4"
                    opacity="0.85"
                  />
                  <ellipse cx="35" cy="30" rx="8" ry="10" fill="#FFE5B4" opacity="0.7" />
                  <circle cx="38" cy="35" r="3" fill="#E6A27A" opacity="0.8" />
                  <circle cx="30" cy="25" r="2" fill="#F1D1D4" opacity="0.9" />
                  
                  {/* Lower left wing */}
                  <path
                    d="M 60 65 Q 45 72 35 80 Q 28 86 30 92 Q 35 98 42 93 Q 48 88 52 80 Q 57 72 60 65"
                    fill="#D9969F"
                    opacity="0.9"
                  />
                  <path
                    d="M 60 65 Q 48 70 40 76 Q 36 80 38 84 Q 41 88 45 84 Q 49 80 54 74 Q 58 69 60 65"
                    fill="#F1D1D4"
                    opacity="0.75"
                  />
                </g>

                {/* Right Wing */}
                <g className="butterfly-wing butterfly-wing-right">
                  <path
                    d="M 60 60 Q 85 50 95 35 Q 102 25 100 18 Q 95 10 88 15 Q 80 20 75 30 Q 68 45 60 60"
                    fill="#D9969F"
                    opacity="0.95"
                  />
                  <path
                    d="M 60 60 Q 80 55 88 45 Q 92 38 90 32 Q 87 28 82 32 Q 77 36 72 45 Q 65 52 60 60"
                    fill="#F1D1D4"
                    opacity="0.85"
                  />
                  <ellipse cx="85" cy="30" rx="8" ry="10" fill="#FFE5B4" opacity="0.7" />
                  <circle cx="82" cy="35" r="3" fill="#E6A27A" opacity="0.8" />
                  <circle cx="90" cy="25" r="2" fill="#F1D1D4" opacity="0.9" />
                  
                  {/* Lower right wing */}
                  <path
                    d="M 60 65 Q 75 72 85 80 Q 92 86 90 92 Q 85 98 78 93 Q 72 88 68 80 Q 63 72 60 65"
                    fill="#D9969F"
                    opacity="0.9"
                  />
                  <path
                    d="M 60 65 Q 72 70 80 76 Q 84 80 82 84 Q 79 88 75 84 Q 71 80 66 74 Q 62 69 60 65"
                    fill="#F1D1D4"
                    opacity="0.75"
                  />
                </g>

                {/* Body - drawn on top */}
                <g className="butterfly-body">
                  <ellipse cx="60" cy="65" rx="3.5" ry="28" fill="#654321" />
                  <ellipse cx="60" cy="64" rx="2.5" ry="25" fill="#8B6F47" />
                  <ellipse cx="60" cy="63" rx="2" ry="22" fill="#A0826D" />
                  <circle cx="60" cy="55" r="4" fill="#4A3423" />
                  <ellipse cx="60" cy="75" rx="2.5" ry="10" fill="#654321" />
                  
                  {/* Antennae */}
                  <line x1="60" y1="55" x2="55" y2="45" stroke="#4A3423" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="60" y1="55" x2="65" y2="45" stroke="#4A3423" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="55" cy="45" r="2" fill="#654321" />
                  <circle cx="65" cy="45" r="2" fill="#654321" />
                </g>
              </svg>
            </motion.div>
          </motion.div>

          {/* Butterfly 2 - Different path and timing at CTA level */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{ 
              perspective: '1000px',
              bottom: '18%',
              left: 0,
              width: '100%',
            }}
            initial={{ x: '90%', y: 0 }}
            animate={{
              x: ['90%', '78%', '62%', '45%', '28%', '12%', '5%', '18%', '35%', '55%', '75%', '90%'],
              y: [0, 10, -8, 15, 5, 20, 8, -5, 18, 12, 5, 0],
            }}
            transition={{
              duration: 38,
              repeat: Infinity,
              ease: [0.42, 0, 0.58, 1], // Smooth cubic bezier
              delay: 5,
            }}
          >
            <motion.div
              animate={{
                rotate: [0, -10, -6, 8, 12, -8, -12, 5, 10, -5, 8, 0],
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                width="50"
                height="50"
                viewBox="0 0 120 120"
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
              >
                {/* Left Wing */}
                <g className="butterfly-wing butterfly-wing-left">
                  <path
                    d="M 60 60 Q 38 52 28 38 Q 22 28 24 22 Q 28 15 35 20 Q 42 25 48 35 Q 55 48 60 60"
                    fill="#F1D1D4"
                    opacity="0.95"
                  />
                  <ellipse cx="38" cy="35" rx="9" ry="11" fill="#D9969F" opacity="0.8" />
                  <circle cx="35" cy="30" r="3" fill="#E6A27A" opacity="0.85" />
                  
                  {/* Lower left wing */}
                  <path
                    d="M 60 65 Q 47 70 38 78 Q 32 84 34 90 Q 38 95 44 90 Q 50 85 55 78 Q 58 71 60 65"
                    fill="#F1D1D4"
                    opacity="0.9"
                  />
                </g>

                {/* Right Wing */}
                <g className="butterfly-wing butterfly-wing-right">
                  <path
                    d="M 60 60 Q 82 52 92 38 Q 98 28 96 22 Q 92 15 85 20 Q 78 25 72 35 Q 65 48 60 60"
                    fill="#F1D1D4"
                    opacity="0.95"
                  />
                  <ellipse cx="82" cy="35" rx="9" ry="11" fill="#D9969F" opacity="0.8" />
                  <circle cx="85" cy="30" r="3" fill="#E6A27A" opacity="0.85" />
                  
                  {/* Lower right wing */}
                  <path
                    d="M 60 65 Q 73 70 82 78 Q 88 84 86 90 Q 82 95 76 90 Q 70 85 65 78 Q 62 71 60 65"
                    fill="#F1D1D4"
                    opacity="0.9"
                  />
                </g>

                {/* Body */}
                <g className="butterfly-body">
                  <ellipse cx="60" cy="64" rx="3" ry="24" fill="#654321" />
                  <ellipse cx="60" cy="63" rx="2.2" ry="22" fill="#8B6F47" />
                  <circle cx="60" cy="56" r="3.5" fill="#4A3423" />
                  
                  {/* Antennae */}
                  <line x1="60" y1="56" x2="56" y2="48" stroke="#4A3423" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="60" y1="56" x2="64" y2="48" stroke="#4A3423" strokeWidth="1.2" strokeLinecap="round" />
                  <circle cx="56" cy="48" r="1.5" fill="#654321" />
                  <circle cx="64" cy="48" r="1.5" fill="#654321" />
                </g>
              </svg>
            </motion.div>
          </motion.div>

          {/* Butterfly 3 - Smaller, flies at CTA level */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{ 
              perspective: '1000px',
              bottom: '12%',
              left: 0,
              width: '100%',
            }}
            initial={{ x: '45%', y: 0 }}
            animate={{
              x: ['45%', '58%', '70%', '82%', '88%', '75%', '58%', '40%', '22%', '8%', '20%', '35%', '45%'],
              y: [0, 12, 5, 18, 10, -5, 15, 8, -8, 12, 18, 8, 0],
            }}
            transition={{
              duration: 32,
              repeat: Infinity,
              ease: [0.43, 0.13, 0.57, 0.87], // Smooth flowing bezier curve
              delay: 10,
            }}
          >
            <motion.div
              animate={{
                rotate: [0, 9, 12, -5, -10, 8, 11, -8, -6, 10, 5, -8, 0],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 120 120"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
              >
                {/* Left Wing */}
                <g className="butterfly-wing butterfly-wing-left">
                  <path
                    d="M 60 60 Q 40 53 30 40 Q 24 30 26 24 Q 30 18 36 23 Q 43 28 50 38 Q 56 50 60 60"
                    fill="#D9969F"
                    opacity="0.95"
                  />
                  <ellipse cx="40" cy="38" rx="7" ry="9" fill="#F1D1D4" opacity="0.75" />
                  <circle cx="37" cy="33" r="2.5" fill="#FFE5B4" opacity="0.8" />
                </g>

                {/* Right Wing */}
                <g className="butterfly-wing butterfly-wing-right">
                  <path
                    d="M 60 60 Q 80 53 90 40 Q 96 30 94 24 Q 90 18 84 23 Q 77 28 70 38 Q 64 50 60 60"
                    fill="#D9969F"
                    opacity="0.95"
                  />
                  <ellipse cx="80" cy="38" rx="7" ry="9" fill="#F1D1D4" opacity="0.75" />
                  <circle cx="83" cy="33" r="2.5" fill="#FFE5B4" opacity="0.8" />
                </g>

                {/* Body */}
                <g className="butterfly-body">
                  <ellipse cx="60" cy="63" rx="2.5" ry="20" fill="#654321" />
                  <ellipse cx="60" cy="62" rx="2" ry="18" fill="#8B6F47" />
                  <circle cx="60" cy="57" r="3" fill="#4A3423" />
                  
                  {/* Antennae */}
                  <line x1="60" y1="57" x2="57" y2="50" stroke="#4A3423" strokeWidth="1" strokeLinecap="round" />
                  <line x1="60" y1="57" x2="63" y2="50" stroke="#4A3423" strokeWidth="1" strokeLinecap="round" />
                  <circle cx="57" cy="50" r="1.2" fill="#654321" />
                  <circle cx="63" cy="50" r="1.2" fill="#654321" />
                </g>
              </svg>
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Flower decoration - Mobile only */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center md:hidden z-10 pointer-events-none">
        <img 
          src="/decoration/flower-decoration-buttom.png" 
          alt="Flower decoration" 
          className="w-full max-w-md object-contain"
          style={{ marginBottom: '-2px' }}
        />
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center min-h-screen py-16 sm:py-24 md:py-32">
        <div className="max-w-3xl text-center space-y-6 sm:space-y-8">
          <p
            className="tracking-[0.25em] text-xs sm:text-sm uppercase font-semibold"
            style={{ color: announcementPalette.rose }}
          >
            BE EXCITED!
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold text-balance"
            style={{ color: announcementPalette.parchment }}
          >
            A luminous love story is being lovingly crafted just for you.
          </h1>
          <p
            className="text-base sm:text-lg md:text-xl leading-relaxed text-balance"
            style={{ color: announcementPalette.parchment }}
          >
            {heroTagline}. Our full wedding invitation experience is blooming
            behind the scenes—thank you for waiting with joyful hearts while we stitch together every romantic detail.
          </p>
          <div className="space-y-3 text-center">
            <div className="relative inline-flex flex-col items-center gap-3 px-8 py-6 mx-auto">
              <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl border border-white/15" aria-hidden />
              <div className="flex items-center gap-4 sm:gap-6 text-4xl sm:text-5xl font-serif font-semibold tracking-tight relative z-10">
                <span
                  className="drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  style={{
                    color: announcementPalette.parchment,
                    letterSpacing: "0.08em",
                  }}
                >
                  Rina
                </span>
                <span
                  className="text-base sm:text-lg font-light uppercase tracking-[0.6em]"
                  style={{ color: announcementPalette.blush }}
                  aria-hidden
                >
                  &amp;
                </span>
                <span
                  className="drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  style={{
                    color: announcementPalette.parchment,
                    letterSpacing: "0.08em",
                  }}
                >
                  Ryan
                </span>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-[0.6rem] sm:text-xs uppercase tracking-[0.5em] text-[rgba(241,209,212,0.9)]">
                <span className="h-px w-6 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                Twin Hearts
                <span className="h-px w-6 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              </div>
            </div>
            <p
              className="text-sm sm:text-base font-light"
              style={{ color: announcementPalette.parchment }}
            >
              May 16, 2026 · {ceremonyVenue}
            </p>
            <p
              className="text-xs sm:text-sm font-light uppercase tracking-widest"
              style={{ color: announcementPalette.parchment }}
            >
              {ceremonyLocation}
            </p>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur px-6 sm:px-10 py-6 sm:py-8 space-y-6">
            <p
              className="text-sm sm:text-base uppercase tracking-[0.4em] text-center font-medium"
              style={{ color: announcementPalette.parchment }}
            >
              Countdown to “I do”
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: "Days", value: timeUntil.days },
                { label: "Hours", value: timeUntil.hours },
                { label: "Minutes", value: timeUntil.minutes },
                { label: "Seconds", value: timeUntil.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-[#364E3E]/60 px-3 py-4 flex flex-col items-center"
                >
                  <span
                    className="text-3xl sm:text-4xl font-serif font-semibold"
                    style={{ color: announcementPalette.parchment }}
                  >
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span
                    className="text-xs uppercase tracking-[0.3em]"
                    style={{ color: announcementPalette.blush }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <p
              className="text-sm sm:text-base text-balance"
              style={{ color: announcementPalette.parchment }}
            >
              Expect a breathtaking reveal of the full site soon—until then, keep the champagne on ice and hearts wide open.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
