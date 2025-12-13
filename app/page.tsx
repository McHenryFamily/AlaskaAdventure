"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Volume2, VolumeX } from "lucide-react"

// ============================================
// LOCATIONS DATA - Mapped to exact coordinates from map image
// ============================================
// Coordinates are percentages (0-100) matching the map's built-in destination squares
// Format: top = y * 100, left = x * 100

const LOCATIONS = [
  {
    id: 1,
    name: "Anchorage",
    top: 23,  // First orange square below the van
    left: 15,
    photos: ["/locations/Anchorage/A1.jpg", "/locations/Anchorage/A2.jpg", "/locations/Anchorage/A3.jpg", "/locations/Anchorage/A4.jpg"],
    description: "Gateway city and home of our friend Dan Sipin.",
  },
  {
    id: 2,
    name: "Hatcher Pass",
    top: 23,  // Top-right corner node
    left: 38,
    photos: ["/locations/Hatcher Pass/HP1.jpg", "/locations/Hatcher Pass/HP2.jpg", "/locations/Hatcher Pass/HP3.jpg", "/locations/Hatcher Pass/HP4.jpg", "/locations/Hatcher Pass/HP5.jpg", "/locations/Hatcher Pass/HP6.jpg"],
    description: "Mountain roads, mining town, and alpine beauty.",
  },
  {
    id: 3,
    name: "Portage Valley",
    top: 39,  // Node directly below A
    left: 15,
    photos: ["/locations/Portage Valley/PV0.mp4", "/locations/Portage Valley/PV1.jpg", "/locations/Portage Valley/PV2.jpg", "/locations/Portage Valley/PV3.jpg", "/locations/Portage Valley/PV4.jpg", "/locations/Portage Valley/PV5.jpg", "/locations/Portage Valley/PV6.jpg", "/locations/Portage Valley/PV7.jpg"],
    description: "Glacier views, turquoise water, salmonberry foraging.",
  },
  {
    id: 4,
    name: "Whittier",
    top: 39,  // Node to the right of PV
    left: 24,
    photos: ["/locations/Whittier/W0.mp4", "/locations/Whittier/W1.jpg", "/locations/Whittier/W2.jpg", "/locations/Whittier/W3.jpg", "/locations/Whittier/W4.jpg", "/locations/Whittier/W5.jpg"],
    description: "Tunnel town with dramatic fjords and harbor.",
  },
  {
    id: 5,
    name: "Kenai Fjords NP",
    top: 58,  // Central junction node
    left: 24,
    photos: ["/locations/Kenai Fjords NP/KF1.jpg", "/locations/Kenai Fjords NP/KF2.jpg", "/locations/Kenai Fjords NP/KF3.jpg", "/locations/Kenai Fjords NP/KF4.jpg"],
    description: "Glaciers, wildlife, beautiful scenery.",
  },
  {
    id: 6,
    name: "Seward",
    top: 68,  // Small diagonal node bottom-right of KF NP
    left: 30,
    photos: ["/locations/Seward/S1.jpeg", "/locations/Seward/S2.jpeg", "/locations/Seward/S3.jpeg", "/locations/Seward/S4.jpeg"],
    description: "Bustling port town with fjords and art.",
  },
  {
    id: 7,
    name: "Homer",
    top: 80,  // Far bottom-left diagonal end
    left: 7,
    photos: ["/locations/Homer/H1.jpg", "/locations/Homer/H2.jpg", "/locations/Homer/H3.jpg", "/locations/Homer/H4.jpg", "/locations/Homer/H5.jpg"],
    description: "Explored the Spit at the world's edge.",
  },
  {
    id: 8,
    name: "Wrangell–St. Elias NP",
    top: 45,  // Node in middle-right section
    left: 66,
    photos: ["/locations/Wrangell St. Elias NP/WSE1.jpg", "/locations/Wrangell St. Elias NP/WSE2.jpg", "/locations/Wrangell St. Elias NP/WSE3.jpg", "/locations/Wrangell St. Elias NP/WSE4.jpg"],
    description: "Largest national park in America.",
  },
  {
    id: 9,
    name: "Valdez",
    top: 66,  // Final node in bottom-right green area
    left: 57,
    photos: ["/locations/Valdez/V0.mp4", "/locations/Valdez/V1.jpg", "/locations/Valdez/V2.jpg", "/locations/Valdez/V3.jpg", "/locations/Valdez/V4.jpg", "/locations/Valdez/V5.jpg"],
    description: "250 million pink salmon return annually to the hatchery.",
  },
]

// Green Pipe Warp Zones
const WARP_PIPES = [
  { id: 1, top: 43, left: 13, width: 8, height: 8 },  // Left vertical pipe
  { id: 2, top: 23, left: 57, width: 8, height: 8 },  // Right pipe in mountains
]

// ============================================
// CHARACTER DATA
// ============================================
const CHARACTERS = [
  { id: 1, name: "Christina", image: "/characters/character1.PNG" },
  { id: 2, name: "Harriet", image: "/characters/character2.PNG" },
  { id: 3, name: "Eloise", image: "/characters/character3.PNG" },
  { id: 4, name: "Stephen", image: "/characters/character4.PNG" },
  { id: 5, name: "Odie", image: "/characters/character5.PNG" },
]

// ============================================
// GAME SCREENS ENUM
// ============================================
type GameScreen = "title" | "character-select" | "map"

// ============================================
// TITLE SCREEN COMPONENT
// ============================================
function TitleScreen({
  onStart,
  isMuted,
  toggleMute,
}: {
  onStart: () => void
  isMuted: boolean
  toggleMute: () => void
}) {
  const [showPress, setShowPress] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [showLetsGo, setShowLetsGo] = useState(false) // ✅ NEW

  // Start exactly once (click OR auto)
  const startOnce = () => {
    if ((window as any).__started) return
    ;(window as any).__started = true

    setShowLetsGo(false)

    onStart()
  }

  // Auto-start after 25 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      startOnce()
    }, 25000)

    return () => clearTimeout(timer)
  }, [])

  // ✅ NEW: Show "LET'S GO!" 5 seconds before auto-start
  useEffect(() => {
    const warnTimer = setTimeout(() => {
      setShowLetsGo(true)
    }, 20000)

    return () => clearTimeout(warnTimer)
  }, [])

  // Blink PRESS START
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPress((prev) => !prev)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(hasTouch || isSmallScreen)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* 16:9 Letterbox Container */}
      <div
        className="relative w-full bg-black md:h-screen"
        style={{
          aspectRatio: "16 / 9",
          maxHeight: "100vh",
          maxWidth: "calc(100vh * 16 / 9)",
        }}
      >
        {/* Background */}
        <img
          src="/title/title background.png"
          alt="Snowy Alaska landscape"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "fill" }}
        />

        {/* ✅ NEW: Auto-advance cue — centered ABOVE the van */}
        {showLetsGo && (
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none"
            style={{
              bottom: isMobile
                ? "calc(96px + 96px + 24px)"     // mobile: van bottom + van height + padding
                : "calc(10rem + 9rem + 1.5rem)", // desktop: bottom-40 + md:h-36 + padding
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
          >
            <div
              className="text-white font-bold drop-shadow-[3px_3px_0px_#000]"
              style={{ fontSize: isMobile ? "14px" : "22px" }}
            >
              ▶ LET&apos;S GO!
            </div>
          </motion.div>
        )}

        {/* Main Content Container */}
        <div
          className="relative z-10 w-full h-full flex flex-col items-center justify-end px-4 md:pb-12"
          style={{ paddingBottom: isMobile ? "32px" : undefined }}
        >
          {/* Press Start Button */}
          <motion.button
            onClick={startOnce}
            className="md:text-xl lg:text-2xl text-white md:px-12 md:py-3 md:border-6 border-white bg-black/80 hover:bg-red-600 transition-colors cursor-pointer select-none font-bold"
            style={{
              opacity: showPress ? 1 : 0.3,
              fontSize: isMobile ? "12px" : undefined,
              padding: isMobile ? "6px 20px" : undefined,
              borderWidth: isMobile ? "2px" : undefined,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            PRESS START
          </motion.button>
        </div>

        {/* Animated Van */}
        <motion.div
          className="absolute md:bottom-40 z-0"
          style={{ bottom: isMobile ? "96px" : undefined, left: 0 }}
          initial={{ x: "0px" }}
          animate={{ x: isMobile ? "calc(100% + 100px)" : "calc(100% + 400px)" }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <motion.img
            src="/title/van.PNG"
            alt="Sprinter Van"
            className="md:h-36 lg:h-44 w-auto object-contain"
            style={{ height: isMobile ? "96px" : undefined }}
            animate={{ y: [0, -3, 0] }}
            transition={{
              duration: 0.4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* Mute Toggle */}
        <button
          onClick={toggleMute}
          className="absolute top-4 right-4 z-20 p-3 bg-black/70 border-2 border-white text-white hover:bg-red-600 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>
    </div>
  )
}

// ============================================
// CHARACTER SELECT COMPONENT
// ============================================
function CharacterSelect({ onSelect }: { onSelect: (character: (typeof CHARACTERS)[0]) => void }) {
  const [selectedId, setSelectedId] = useState<number>(1) // Default to first character
  const [isMobile, setIsMobile] = useState(false)

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(hasTouch || isSmallScreen)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSelectedId((prev) => (prev > 1 ? prev - 1 : CHARACTERS.length))
      } else if (e.key === "ArrowRight") {
        setSelectedId((prev) => (prev < CHARACTERS.length ? prev + 1 : 1))
      } else if (e.key === "Enter") {
        const character = CHARACTERS.find((c) => c.id === selectedId)
        if (character) onSelect(character)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [selectedId, onSelect])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* 16:9 Letterbox Container */}
      <div 
        className="relative w-full bg-black md:h-screen"
        style={{ 
          aspectRatio: '16 / 9',
          maxHeight: '100vh',
          maxWidth: 'calc(100vh * 16 / 9)',
        }}
      >
        {/* Background - stretched to fill 16:9 container */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/characters/characters background.PNG"
            alt="Theatre Stage"
            className="w-full h-full"
            style={{ objectFit: 'fill', width: '100%', height: '100%' }}
          />
        </div>

        {/* Character Grid Overlay */}
        <div 
          className="relative z-10 flex flex-col items-center justify-end px-4 w-full h-full md:pb-36"
          style={{ paddingBottom: isMobile ? '64px' : undefined }}
        >
        {/* Title */}
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="md:text-3xl text-white md:mb-16 drop-shadow-[3px_3px_0px_#000] font-bold md:mt-12"
          style={{
            fontSize: isMobile ? '16px' : undefined,
            marginBottom: isMobile ? '24px' : undefined,
            marginTop: isMobile ? '16px' : undefined
          }}
        >
          SELECT YOUR PLAYER
        </motion.h2>

        {/* Characters Grid */}
        <div 
          className="grid grid-cols-5 md:gap-4 md:mb-10 items-end"
          style={{
            gap: isMobile ? '4px' : undefined,
            marginBottom: isMobile ? '16px' : undefined
          }}
        >
          {CHARACTERS.map((character, index) => {
            // Individual character sizing: Eloise shorter, Stephen tallest, Odie half size
            const getCharacterSize = (id: number) => {
              if (isMobile) {
                // Mobile sizes - much smaller
                if (id === 3) return { width: '48px', height: '72px' } // Eloise - shorter
                if (id === 4) return { width: '56px', height: '92px' } // Stephen - tallest
                if (id === 5) return { width: '32px', height: '52px' } // Odie - half size
                return { width: '52px', height: '84px' } // Christina & Harriet - normal
              }
              // Desktop sizes
              if (id === 3) return "w-18 h-28 md:w-24 md:h-38" // Eloise - shorter
              if (id === 4) return "w-22 h-36 md:w-32 md:h-52" // Stephen - tallest
              if (id === 5) return "w-10 h-16 md:w-14 md:h-22" // Odie - half size
              return "w-20 h-32 md:w-28 md:h-44" // Christina & Harriet - normal
            }
            
            return (
              <motion.button
                key={character.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setSelectedId(character.id)}
                onClick={() => onSelect(character)}
                className="relative bg-transparent flex flex-col items-center cursor-pointer"
              >
                {/* Arrow indicator above - shows on selected character */}
                {selectedId === character.id && (
                  <div 
                    className="absolute md:-top-8 left-1/2 -translate-x-1/2"
                    style={{ top: isMobile ? '-16px' : undefined }}
                  >
                    <span 
                      className="text-yellow-400 md:text-xl"
                      style={{ fontSize: isMobile ? '12px' : undefined }}
                    >
                      ▼
                    </span>
                  </div>
                )}
                
                <img
                  src={character.image}
                  alt={character.name}
                  className={isMobile ? "object-contain" : `${getCharacterSize(character.id)} object-contain`}
                  style={isMobile ? getCharacterSize(character.id) as any : undefined}
                />
                <p 
                  className="md:text-[10px] text-white text-center font-bold drop-shadow-[2px_2px_0px_#000]"
                  style={{
                    fontSize: isMobile ? '7px' : undefined,
                    marginTop: isMobile ? '8px' : undefined
                  }}
                >
                  {character.name}
                </p>
              </motion.button>
            )
          })}
        </div>

        {/* Instructions */}
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
          className="md:text-sm text-white font-bold drop-shadow-[2px_2px_0px_#000]"
          style={{ fontSize: isMobile ? '8px' : undefined }}
        >
          USE ← → KEYS THEN PRESS ENTER OR CLICK CHARACTER TO SELECT
        </motion.p>
      </div>
      </div>
    </div>
  )
}

// ============================================
// MEDIA MODAL COMPONENT
// ============================================
function MediaModal({
  location,
  onClose,
  mapAudio,
  isMuted,
}: {
  location: (typeof LOCATIONS)[0]
  onClose: () => void
  mapAudio: HTMLAudioElement | null
  isMuted: boolean
}) {
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [locationAudio] = useState(() => {
    const audio = new Audio("/audio/locations song.ogg")
    audio.loop = true
    audio.volume = 0.5
    return audio
  })

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(hasTouch || isSmallScreen)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Pause map music and play location music when modal opens
  useEffect(() => {
    if (mapAudio) {
      mapAudio.pause()
    }
    
    // Only play if not muted
    if (!isMuted) {
      locationAudio.play().catch(() => console.log("Location audio blocked"))
    }
    
    return () => {
      locationAudio.pause()
      locationAudio.currentTime = 0
      
      // Resume map music when modal closes (only if not muted)
      if (mapAudio && !isMuted) {
        mapAudio.play().catch(() => {})
      }
    }
  }, [mapAudio, locationAudio, isMuted])

  // Handle mute changes while modal is open
  useEffect(() => {
    if (isMuted) {
      locationAudio.pause()
    } else {
      locationAudio.play().catch(() => {})
    }
  }, [isMuted, locationAudio])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setCurrentPhoto((prev) => (prev === 0 ? location.photos.length - 1 : prev - 1))
      } else if (e.key === "ArrowRight") {
        setCurrentPhoto((prev) => (prev === location.photos.length - 1 ? 0 : prev + 1))
      } else if (e.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [location.photos.length, onClose])

  const goToPrevious = () => {
    setCurrentPhoto((prev) => (prev === 0 ? location.photos.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentPhoto((prev) => (prev === location.photos.length - 1 ? 0 : prev + 1))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
      style={{ padding: isMobile ? '4px' : '16px' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-gradient-to-b from-gray-900 to-black md:border-8 md:p-6 mx-auto"
        style={{
          boxShadow: "0 0 0 4px #444, 0 0 0 8px #222, 0 20px 40px rgba(0,0,0,0.8)",
          borderWidth: isMobile ? '2px' : undefined,
          padding: isMobile ? '4px' : undefined,
          borderColor: 'white',
          maxWidth: isMobile ? '70%' : '768px',
          width: isMobile ? '70%' : '100%'
        }}
      >
        {/* Top Bar with Location Info */}
        <div 
          className="flex items-center justify-between md:mb-3 md:pb-3 md:border-b-4 border-white/20"
          style={{
            marginBottom: isMobile ? '2px' : undefined,
            paddingBottom: isMobile ? '2px' : undefined,
            borderBottomWidth: isMobile ? '1px' : undefined
          }}
        >
          <div className="flex-1">
            <h3 
              className="md:text-2xl text-yellow-400 font-bold drop-shadow-[3px_3px_0px_#000]"
              style={{
                fontSize: isMobile ? '9px' : undefined,
                marginBottom: isMobile ? '1px' : undefined,
                lineHeight: isMobile ? '1.2' : undefined
              }}
            >
              {location.name}
            </h3>
            <p 
              className="md:text-xs text-white/80 font-bold"
              style={{ 
                fontSize: isMobile ? '6px' : undefined,
                lineHeight: isMobile ? '1.2' : undefined
              }}
            >
              {location.description}
            </p>
          </div>
          
          {/* Photo Counter */}
          <div 
            className="bg-black/80 md:border-4 border-white md:px-3 md:py-1"
            style={{
              borderWidth: isMobile ? '1px' : undefined,
              padding: isMobile ? '1px 4px' : undefined,
              marginLeft: isMobile ? '4px' : '12px'
            }}
          >
            <p 
              className="md:text-sm text-yellow-400 font-bold whitespace-nowrap"
              style={{ fontSize: isMobile ? '7px' : undefined }}
            >
              {currentPhoto + 1}/{location.photos.length}
            </p>
          </div>
        </div>

        {/* Photo/Video Viewer */}
        <div 
          className="relative bg-black md:border-4 border-white/30 md:mb-4 overflow-hidden"
          style={{
            borderWidth: isMobile ? '1px' : undefined,
            marginBottom: isMobile ? '2px' : undefined,
            aspectRatio: isMobile ? '2.5 / 1' : '16 / 9'
          }}
        >
          {/* Scanline overlay for retro effect */}
          <div className="absolute inset-0 pointer-events-none z-10 opacity-10"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
            }}
          />
          
          <AnimatePresence mode="wait">
            {(location.photos[currentPhoto].toLowerCase().endsWith('.mov') || 
              location.photos[currentPhoto].toLowerCase().endsWith('.mp4')) ? (
              <motion.div
                key={currentPhoto}
                className="w-full h-full"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <video
                  src={location.photos[currentPhoto]}
                  className="w-full h-full object-contain bg-black"
                  controls
                  autoPlay
                  loop
                  playsInline
                  muted
                  onError={(e) => console.error('Video error:', e)}
                >
                  Your browser does not support the video tag.
                </video>
              </motion.div>
            ) : (
              <motion.img
                key={currentPhoto}
                src={location.photos[currentPhoto]}
                alt={`${location.name} photo ${currentPhoto + 1}`}
                className="w-full h-full object-contain bg-black"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute md:left-4 top-1/2 -translate-y-1/2 md:text-4xl text-white hover:text-yellow-400 transition-all z-20 bg-black/80 border-white hover:scale-110 active:scale-95"
            style={{
              left: isMobile ? '1px' : undefined,
              fontSize: isMobile ? '12px' : undefined,
              borderWidth: isMobile ? '1px' : '3px',
              padding: isMobile ? '1px 4px' : '4px 12px'
            }}
          >
            ◀
          </button>
          <button
            onClick={goToNext}
            className="absolute md:right-4 top-1/2 -translate-y-1/2 md:text-4xl text-white hover:text-yellow-400 transition-all z-20 bg-black/80 border-white hover:scale-110 active:scale-95"
            style={{
              right: isMobile ? '1px' : undefined,
              fontSize: isMobile ? '12px' : undefined,
              borderWidth: isMobile ? '1px' : '3px',
              padding: isMobile ? '1px 4px' : '4px 12px'
            }}
          >
            ▶
          </button>
        </div>

        {/* Bottom Controls */}
        <div className="flex" style={{ gap: isMobile ? '2px' : '12px' }}>
          {/* Exit Button */}
          <motion.button
            onClick={onClose}
            className="flex-1 md:text-sm text-white md:py-3 md:border-4 border-red-500 bg-red-600 hover:bg-red-500 transition-colors font-bold"
            style={{
              fontSize: isMobile ? '8px' : undefined,
              padding: isMobile ? '4px' : undefined,
              borderWidth: isMobile ? '1px' : undefined
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            ✕ CLOSE (ESC)
          </motion.button>
        </div>

        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-yellow-400" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-yellow-400" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-yellow-400" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-yellow-400" />
      </motion.div>
    </motion.div>
  )
}

// ============================================
// WARP ZONE MODAL COMPONENT
// ============================================
function WarpZoneModal({ onClose, mapAudio, isMuted }: { onClose: () => void, mapAudio: HTMLAudioElement | null, isMuted: boolean }) {
  const [isMobile, setIsMobile] = useState(false)
  const [warpAudio] = useState(() => {
    const audio = new Audio("/audio/uponthe.ogg")
    audio.loop = true
    audio.volume = 0.5
    return audio
  })

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(hasTouch || isSmallScreen)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Pause map music and play warp zone music
  useEffect(() => {
    if (mapAudio) {
      mapAudio.pause()
    }
    
    if (!isMuted) {
      warpAudio.play().catch(() => console.log("Warp audio blocked"))
    }
    
    return () => {
      warpAudio.pause()
      warpAudio.currentTime = 0
      
      // Resume map music when closing
      if (mapAudio && !isMuted) {
        mapAudio.play().catch(() => {})
      }
    }
  }, [mapAudio, warpAudio, isMuted])

  // Handle mute changes
  useEffect(() => {
    if (isMuted) {
      warpAudio.pause()
    } else {
      warpAudio.play().catch(() => {})
    }
  }, [isMuted, warpAudio])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
      style={{ padding: isMobile ? '4px' : '16px' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-black md:border-6 border-white md:p-6 mx-auto"
        style={{
          boxShadow: "0 0 0 4px #444, 0 0 0 8px #222, 0 20px 40px rgba(0,0,0,0.8)",
          borderWidth: isMobile ? '2px' : undefined,
          padding: isMobile ? '4px' : undefined,
          maxWidth: isMobile ? '70%' : '672px',
          width: isMobile ? '70%' : '100%'
        }}
      >
        {/* Holiday Background */}
        <div 
          className="relative bg-black md:border-4 border-white/30 md:mb-4 overflow-hidden"
          style={{
            borderWidth: isMobile ? '1px' : undefined,
            marginBottom: isMobile ? '2px' : undefined,
            aspectRatio: isMobile ? '2.5 / 1' : '16 / 9'
          }}
        >
          <img
            src="/locations/Warp Zone/Holiday.PNG"
            alt="Happy Holidays"
            className="w-full h-full object-contain bg-black"
          />
          
          {/* Twinkle overlay effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Message */}
        <div 
          className="text-center md:mb-4"
          style={{ marginBottom: isMobile ? '2px' : undefined }}
        >
          <motion.h2
            className="md:text-2xl text-yellow-400 font-bold drop-shadow-[3px_3px_0px_#000]"
            style={{
              fontSize: isMobile ? '10px' : undefined,
              marginBottom: isMobile ? '2px' : undefined,
              lineHeight: isMobile ? '1.2' : undefined
            }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            🎄 WARP ZONE 🎄
          </motion.h2>
          <p 
            className="md:text-base text-white font-bold drop-shadow-[2px_2px_0px_#000]"
            style={{ 
              fontSize: isMobile ? '7px' : undefined,
              lineHeight: isMobile ? '1.2' : undefined
            }}
          >
            Thanks for joining our adventure. Happy Holidays!
          </p>
        </div>

        {/* Back Button */}
        <motion.button
          onClick={onClose}
          className="w-full md:text-sm text-white md:py-3 md:border-4 border-red-500 bg-red-600 hover:bg-red-500 transition-colors font-bold"
          style={{
            fontSize: isMobile ? '8px' : undefined,
            padding: isMobile ? '4px' : undefined,
            borderWidth: isMobile ? '1px' : undefined
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          ← BACK TO MAP (ESC)
        </motion.button>

        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-yellow-400" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-yellow-400" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-yellow-400" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-yellow-400" />
      </motion.div>
    </motion.div>
  )
}

// ============================================
// MAP SCREEN COMPONENT
// ============================================
function MapScreen({
  character,
  isMuted,
  toggleMute,
  mapAudio,
}: {
  character: (typeof CHARACTERS)[0]
  isMuted: boolean
  toggleMute: () => void
  mapAudio: HTMLAudioElement | null
}) {
  const [playerPosition, setPlayerPosition] = useState({ top: 23, left: 15 }) // Start at Anchorage
  const [isMoving, setIsMoving] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<(typeof LOCATIONS)[0] | null>(null)
  const [visitedLocations, setVisitedLocations] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showWarpZone, setShowWarpZone] = useState(false)
  const [warpZoneVisited, setWarpZoneVisited] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [showCursor, setShowCursor] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  
  const totalLocations = LOCATIONS.length + 1 // 9 locations + 1 warp zone = 10
  const visitedCount = visitedLocations.length + (warpZoneVisited ? 1 : 0)

  // Sound effects
  const [coinSound] = useState(() => new Audio("/sfx/super-mario-world-coin-sound.mp3"))
  const [pipeSound] = useState(() => new Audio("/sfx/super-mario-bros.mp3"))
  const [worldClearSound] = useState(() => new Audio("/sfx/mario-nes-world-clear.mp3"))

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 768
      setIsMobile(hasTouch || isSmallScreen)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Play world clear sound when all locations are visited
  useEffect(() => {
    if (visitedCount === totalLocations && !isMuted) {
      worldClearSound.currentTime = 0
      worldClearSound.play().catch(() => console.log("World clear sound blocked"))
    }
  }, [visitedCount, totalLocations, isMuted, worldClearSound])

  // Track mouse position for custom cursor (desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
      setShowCursor(true)
    }

    const handleMouseLeave = () => {
      setShowCursor(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  const handleLocationClick = useCallback(
    (location: (typeof LOCATIONS)[0]) => {
      if (isMoving) return

      // Play coin sound when clicking a location
      if (!isMuted) {
        coinSound.currentTime = 0
        coinSound.play().catch(() => console.log("Coin sound blocked"))
      }

      setIsMoving(true)
      setPlayerPosition({ top: location.top, left: location.left })

      // Wait for movement animation to complete (1.2s + buffer)
      setTimeout(() => {
        setIsMoving(false)
        setVisitedLocations((prev) => (prev.includes(location.id) ? prev : [...prev, location.id]))
        setIsLoading(true)
        
        // Show loading briefly then open modal
        setTimeout(() => {
          setIsLoading(false)
          setSelectedLocation(location)
        }, 500)
      }, 1400)
    },
    [isMoving, isMuted, coinSound],
  )

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 16:9 Letterbox Container - Mobile gets letterbox, Desktop fills screen */}
      <div 
        className="relative w-full bg-black md:h-screen md:cursor-none"
        style={{ 
          aspectRatio: '16 / 9',
          maxHeight: '100vh',
          maxWidth: 'calc(100vh * 16 / 9)',
        }}
      >
        {/* Custom Cursor - Desktop only */}
        {showCursor && (
          <div 
            className="fixed pointer-events-none z-[100] hidden md:block"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <img
              src={`/map/curser character${character.id}.PNG`}
              alt="Cursor"
              className="w-8 h-12 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        )}

        {/* Map Background - stretched to fill 16:9 container */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="/map/map.png" 
            alt="Alaska Map" 
            className="w-full h-full"
            style={{ objectFit: 'fill' }}
          />
        </div>

        {/* Game Container */}
        <div className="relative w-full h-full"
        >

        {/* Ambient Animals */}
        {/* Orca - Deep water at the bottom */}
        <motion.img
          src="/map/orca.png"
          alt="Orca"
          className="absolute w-12 sm:w-16 md:w-24 lg:w-32 h-auto z-10 object-contain"
          style={{ top: "75%", left: "40%" }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />

        {/* Moose - Grassy area, closer to green pipe */}
        <motion.img
          src="/map/moose.PNG"
          alt="Moose"
          className="absolute w-8 sm:w-12 md:w-20 lg:w-24 h-auto z-10 object-contain"
          style={{ top: "17%", left: "65%" }}
          animate={{
            x: [0, 10, 0, -10, 0],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />

        {/* Bird (Jay) - Middle green area */}
        <motion.img
          src="/map/jay.png"
          alt="Bird"
          className="absolute w-6 sm:w-8 md:w-12 lg:w-16 h-auto z-10 object-contain"
          style={{ top: "38%", left: "42%" }}
          animate={{
            y: [0, -20, -15, -20, 0],
            x: [0, 3, 5, 3, 0],
          }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />

        {/* Ferry Boat - Animates along yellow line from coastline to boat icon */}
        <motion.img
          src="/map/boat.png"
          alt="Ferry"
          className="absolute w-8 sm:w-12 md:w-16 lg:w-20 h-auto z-10 object-contain"
          initial={{ top: "43%", left: "24%" }}
          animate={{ top: "65%", left: "49%" }}
          transition={{ 
            duration: 6, 
            repeat: Number.POSITIVE_INFINITY, 
            repeatType: "reverse", 
            ease: "linear" 
          }}
        />

        {/* Location Pins */}
        {LOCATIONS.map((location) => (
          <motion.button
            key={location.id}
            onClick={() => handleLocationClick(location)}
            className={`absolute z-20 transform -translate-x-1/2 -translate-y-1/2 group ${
              isMoving ? "pointer-events-none" : "cursor-pointer"
            }`}
            style={{ top: `${location.top}%`, left: `${location.left}%` }}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Pin Icon */}
            <motion.div
              className={`relative w-6 h-6 md:w-8 md:h-8 rounded-full border-4 border-white ${
                visitedLocations.includes(location.id) ? "bg-green-500" : "bg-red-500"
              } shadow-lg`}
              animate={{
                boxShadow: visitedLocations.includes(location.id) 
                  ? ["0 0 0 0 rgba(34,197,94,0.7)", "0 0 0 12px rgba(34,197,94,0)"]
                  : ["0 0 0 0 rgba(239,68,68,0.7)", "0 0 0 12px rgba(239,68,68,0)"],
              }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            >
              {/* Checkmark for visited */}
              {visitedLocations.includes(location.id) && (
                <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </span>
              )}
              {/* NEW badge for unvisited */}
              {!visitedLocations.includes(location.id) && (
                <motion.div
                  className="absolute -top-2 -right-2 bg-yellow-400 border-2 border-black px-1 text-[6px] font-bold"
                  animate={{ rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  NEW
                </motion.div>
              )}
            </motion.div>
            
            {/* Location Label */}
            <div className={`absolute -bottom-8 whitespace-nowrap ${
              location.name === "Portage Valley" 
                ? "left-1/2 -translate-x-full" 
                : "left-1/2 -translate-x-1/2"
            }`}>
              <div className="bg-black/90 border-2 border-white px-2 py-1 group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                <span className="text-[8px] md:text-[10px] font-bold drop-shadow-[1px_1px_0px_rgba(0,0,0,0.5)]">
                  {location.name}
                </span>
              </div>
            </div>
          </motion.button>
        ))}

        {/* Warp Pipes (Invisible Clickable Areas) */}
        {WARP_PIPES.map((pipe) => (
          <motion.button
            key={pipe.id}
            onClick={() => {
              // Play pipe sound when clicking warp zone
              if (!isMuted) {
                pipeSound.currentTime = 0
                pipeSound.play().catch(() => console.log("Pipe sound blocked"))
              }
              setShowWarpZone(true)
              setWarpZoneVisited(true)
            }}
            className="absolute z-20 cursor-pointer"
            style={{ 
              top: `${pipe.top}%`, 
              left: `${pipe.left}%`,
              width: `${pipe.width}%`,
              height: `${pipe.height}%`,
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Invisible clickable area */}
            <div className="w-full h-full bg-transparent hover:bg-green-500/10 transition-all" />
          </motion.button>
        ))}

        {/* Player Character */}
        <motion.div
          className="absolute z-30 transform -translate-x-1/2 -translate-y-full"
          animate={{
            top: `${playerPosition.top}%`,
            left: `${playerPosition.left}%`,
          }}
          transition={{ 
            duration: 1.2, // Slower, more dramatic
            ease: [0.25, 0.1, 0.25, 1]
          }}
        >
          <motion.img
            src={`/map/curser character${character.id}.PNG`}
            alt={character.name}
            className="w-12 h-16 md:w-16 md:h-24 lg:w-20 lg:h-28 object-contain"
            style={{ imageRendering: 'pixelated' }}
            animate={
              isMoving 
                ? { 
                    // Dramatic jump arc - slower and higher
                    y: [0, -50, -80, -50, 0],
                    rotate: [0, -8, 0, 8, 0]
                  }
                : { 
                    // Idle bounce
                    y: [0, -4, 0],
                  }
            }
            transition={{ 
              duration: isMoving ? 1.2 : 1,
              repeat: isMoving ? 0 : Number.POSITIVE_INFINITY,
              ease: isMoving ? [0.33, 0, 0.67, 1] : "easeInOut"
            }}
          />
        </motion.div>

        {/* UI Overlay - Top Bar */}
        <div 
          className="absolute z-40 flex flex-col items-end md:top-4 md:right-4 md:gap-3"
          style={{
            top: isMobile ? '8px' : undefined,
            right: isMobile ? '8px' : undefined,
            gap: isMobile ? '8px' : undefined
          }}
        >
          {/* Player Info Card */}
          <div 
            className="bg-gradient-to-br from-black via-gray-900 to-black md:border-4 border-yellow-400 md:px-5 md:py-3 shadow-2xl"
            style={{
              boxShadow: "0 0 0 2px #000, 0 0 20px rgba(250, 204, 21, 0.3)",
              borderWidth: isMobile ? '2px' : undefined,
              padding: isMobile ? '6px 8px' : undefined
            }}
          >
            <div 
              className="flex items-center md:gap-3 md:mb-2"
              style={{
                gap: isMobile ? '6px' : undefined,
                marginBottom: isMobile ? '6px' : undefined
              }}
            >
              <div 
                className="md:w-8 md:h-8 bg-yellow-400 border-white flex items-center justify-center"
                style={{
                  width: isMobile ? '20px' : undefined,
                  height: isMobile ? '20px' : undefined,
                  borderWidth: isMobile ? '1px' : '2px'
                }}
              >
                <span 
                  className="text-black md:text-xs font-bold"
                  style={{ fontSize: isMobile ? '8px' : undefined }}
                >
                  {character.name[0]}
                </span>
              </div>
              <div>
                <p 
                  className="md:text-xs text-yellow-400 font-bold leading-tight"
                  style={{ fontSize: isMobile ? '7px' : undefined }}
                >
                  PLAYER
                </p>
                <p 
                  className="md:text-sm text-white font-bold leading-tight"
                  style={{ fontSize: isMobile ? '9px' : undefined }}
                >
                  {character.name}
                </p>
              </div>
            </div>
            
            <div 
              className="border-yellow-400/30 md:pt-2 md:mt-2"
              style={{
                borderTopWidth: isMobile ? '1px' : '2px',
                paddingTop: isMobile ? '6px' : undefined,
                marginTop: isMobile ? '6px' : undefined
              }}
            >
              <div 
                className="flex items-center justify-between"
                style={{ marginBottom: isMobile ? '4px' : '4px' }}
              >
                <p 
                  className="md:text-[10px] text-white/80 font-bold"
                  style={{ fontSize: isMobile ? '7px' : undefined }}
                >
                  LOCATIONS
                </p>
                <p 
                  className="md:text-sm text-yellow-400 font-bold"
                  style={{ fontSize: isMobile ? '9px' : undefined }}
                >
                  {visitedCount}/{totalLocations}
                </p>
              </div>
              {/* Progress Bar */}
              <div 
                className="w-full bg-gray-800 border-yellow-400/50 md:h-2.5 relative overflow-hidden"
                style={{
                  borderWidth: isMobile ? '1px' : '2px',
                  height: isMobile ? '6px' : undefined
                }}
              >
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-green-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${(visitedCount / totalLocations) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
              </div>
            </div>
          </div>

          {/* Mute Button */}
          <button
            onClick={toggleMute}
            className="bg-black/90 md:border-4 border-yellow-400 md:p-3 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all shadow-lg"
            style={{
              boxShadow: "0 0 0 2px #000, 0 0 15px rgba(250, 204, 21, 0.2)",
              borderWidth: isMobile ? '2px' : undefined,
              padding: isMobile ? '6px' : undefined
            }}
          >
            {isMuted ? (
              <VolumeX style={{ width: isMobile ? '14px' : undefined, height: isMobile ? '14px' : undefined }} className="md:w-5 md:h-5" />
            ) : (
              <Volume2 style={{ width: isMobile ? '14px' : undefined, height: isMobile ? '14px' : undefined }} className="md:w-5 md:h-5" />
            )}
          </button>
        </div>

        {/* Back to Characters Button - Top Left for mobile, Bottom Left for desktop */}
        <div 
          className="absolute md:bottom-4 md:left-4 z-40"
          style={{
            top: isMobile ? '8px' : undefined,
            left: isMobile ? '8px' : undefined,
            bottom: isMobile ? undefined : undefined
          }}
        >
          <motion.button
            onClick={() => window.location.reload()}
            className="bg-black/90 md:border-4 border-white md:px-4 md:py-2 text-white hover:bg-white hover:text-black transition-all shadow-lg md:text-xs font-bold"
            style={{
              borderWidth: isMobile ? '2px' : undefined,
              padding: isMobile ? '4px 8px' : undefined,
              fontSize: isMobile ? '8px' : undefined
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ← BACK
          </motion.button>
        </div>

        {/* Instructions */}
        <motion.div 
          className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 bg-black/90 border-2 sm:border-4 border-white px-3 sm:px-6 py-1.5 sm:py-3 z-40 shadow-lg"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <p className="text-[8px] sm:text-[9px] md:text-[11px] text-white text-center font-bold">
            🎯 CLICK A LOCATION TO TRAVEL
          </p>
        </motion.div>

        {/* Loading Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 z-50"
          >
            <div className="bg-black border-8 border-white px-8 py-6 text-center">
              <motion.p
                className="text-2xl md:text-3xl text-yellow-400 font-bold mb-4"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              >
                LOADING...
              </motion.p>
              <div className="flex gap-2 justify-center">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-4 bg-yellow-400 border-2 border-white"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ 
                      duration: 0.6, 
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.2 
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Media Modal */}
      <AnimatePresence>
        {selectedLocation && (
          <MediaModal 
            location={selectedLocation} 
            onClose={() => setSelectedLocation(null)} 
            mapAudio={mapAudio}
            isMuted={isMuted}
          />
        )}
      </AnimatePresence>

      {/* Warp Zone Modal */}
      <AnimatePresence>
        {showWarpZone && (
          <WarpZoneModal 
            onClose={() => setShowWarpZone(false)} 
            mapAudio={mapAudio}
            isMuted={isMuted}
          />
        )}
      </AnimatePresence>
      </div>
    </div>
  )
}

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function HolidayCardApp() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>("title")
  const [selectedCharacter, setSelectedCharacter] = useState<(typeof CHARACTERS)[0] | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  // Detect if device has touch capability (mobile/tablet)
  useEffect(() => {
    const checkTouchDevice = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        // @ts-ignore - for older browsers
        navigator.msMaxTouchPoints > 0
      )
    }
    setIsTouchDevice(checkTouchDevice())
  }, [])

  // Audio management - simple and working
  useEffect(() => {
    // Stop previous audio
    if (audioElement) {
      audioElement.pause()
      audioElement.src = ""
    }
    
    // Get the right song for current screen
    let songPath = ""
    if (currentScreen === "title") {
      songPath = "/audio/title song.ogg"
    } else if (currentScreen === "character-select") {
      songPath = "/audio/characters song.ogg"
    } else if (currentScreen === "map") {
      songPath = "/audio/map song.ogg"
    }
    
    // Create and play new audio
    const audio = new Audio(songPath)
    audio.loop = true
    audio.volume = 0.5
    
    if (!isMuted) {
      audio.play().catch(() => console.log("Click to enable audio"))
    }
    
    setAudioElement(audio)
    
    return () => {
      audio.pause()
      audio.src = ""
    }
  }, [currentScreen])

  // Handle mute toggle - simple
  useEffect(() => {
    if (!audioElement) return
    
    if (isMuted) {
      audioElement.pause()
    } else {
      audioElement.play().catch(() => {})
    }
  }, [isMuted])

  const toggleMute = () => setIsMuted(!isMuted)

  const handleStart = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentScreen("character-select")
      setIsTransitioning(false)
    }, 300)
  }

  const handleCharacterSelect = (character: (typeof CHARACTERS)[0]) => {
    setSelectedCharacter(character)
    setIsTransitioning(true)

    // Flash white transition
    setTimeout(() => {
      setCurrentScreen("map")
      setIsTransitioning(false)
    }, 500)
  }

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Rotation Prompt for Portrait Mode on Mobile - Only show on actual touch devices */}
      {isTouchDevice && (
        <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center p-8 portrait:flex landscape:hidden">
          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, -90, -90, -90] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="text-6xl mb-6"
            >
              📱
            </motion.div>
            <h2 className="text-xl md:text-2xl text-white font-bold mb-4 drop-shadow-[3px_3px_0px_#000]">
              PLEASE ROTATE YOUR DEVICE
            </h2>
            <p className="text-sm text-white/80 drop-shadow-[2px_2px_0px_#000]">
              This game is best played in landscape mode
            </p>
          </div>
        </div>
      )}

      {/* Screen Transition Flash */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white"
          />
        )}
      </AnimatePresence>

      {/* Screen Content */}
      <AnimatePresence mode="wait">
        {currentScreen === "title" && (
          <motion.div key="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TitleScreen onStart={handleStart} isMuted={isMuted} toggleMute={toggleMute} />
          </motion.div>
        )}

        {currentScreen === "character-select" && (
          <motion.div key="character-select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <CharacterSelect onSelect={handleCharacterSelect} />
          </motion.div>
        )}

        {currentScreen === "map" && selectedCharacter && (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MapScreen 
              character={selectedCharacter} 
              isMuted={isMuted} 
              toggleMute={toggleMute}
              mapAudio={audioElement}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
