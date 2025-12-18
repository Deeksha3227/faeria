"use client"

import { useEffect, useState, useRef } from "react"

interface TrailPoint {
  x: number
  y: number
  timestamp: number
  angle: number
}

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const angleRef = useRef(0)

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)

      angleRef.current += 0.3
      const newPoint: TrailPoint = {
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now(),
        angle: angleRef.current,
      }

      setTrail((prev) => {
        const updated = [...prev, newPoint]
        return updated.slice(-20) // Keep last 20 points
      })
    }

    const hideCursor = () => setIsVisible(false)

    window.addEventListener("mousemove", updateCursor)
    window.addEventListener("mouseleave", hideCursor)

    return () => {
      window.removeEventListener("mousemove", updateCursor)
      window.removeEventListener("mouseleave", hideCursor)
    }
  }, [isVisible])

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      setTrail((prev) => prev.filter((point) => now - point.timestamp < 800))
    }, 50)

    return () => clearInterval(interval)
  }, [])

  if (!isVisible) return null

  const colors = [
    "#ff4444", // Deep red
    "#ff5533", // Red-orange
    "#ff6622", // Coral
    "#ff7711", // Orange-coral
    "#ff8800", // Orange
    "#ffaa44", // Light orange
  ]

  return (
    <>
      {trail.map((point, index) => {
        const age = Date.now() - point.timestamp
        const opacity = Math.max(0, 1 - age / 800)
        const radius = 40
        const spiralX = point.x + Math.cos(point.angle) * radius * (age / 800)
        const spiralY = point.y + Math.sin(point.angle) * radius * (age / 800)
        const size = 12 * (1 - age / 800)
        const colorIndex = Math.floor((index / trail.length) * colors.length)

        return (
          <div
            key={`${point.timestamp}-${index}`}
            className="pointer-events-none fixed z-50"
            style={{
              left: `${spiralX}px`,
              top: `${spiralY}px`,
              transform: "translate(-50%, -50%)",
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              backgroundColor: colors[colorIndex],
              opacity: opacity * 0.8,
              transition: "opacity 0.1s ease-out",
            }}
          />
        )
      })}

      {/* Main cursor dot */}
      <div
        className="pointer-events-none fixed z-50"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          backgroundColor: "#ff4444",
          border: "2px solid #ff8800",
        }}
      />
    </>
  )
}
