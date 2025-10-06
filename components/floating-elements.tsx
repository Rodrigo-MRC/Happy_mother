"use client"

import { Heart } from "lucide-react"
import { useEffect, useState } from "react"

interface FloatingItem {
  id: number
  type: "heart" | "flower"
  left: number
  delay: number
  duration: number
  size: number
  flowerImage?: string
}

export function FloatingElements() {
  const [items, setItems] = useState<FloatingItem[]>([])

  useEffect(() => {
    const flowerImages = [
      "/pink-rose-flower-watercolor.jpg",
      "/white-lily-flower-watercolor.jpg",
      "/lavender-flower-watercolor.jpg",
    ]

    const generateItems = () => {
      const newItems: FloatingItem[] = []

      // Generate 15 hearts
      for (let i = 0; i < 15; i++) {
        newItems.push({
          id: i,
          type: "heart",
          left: Math.random() * 100,
          delay: Math.random() * 8,
          duration: 8 + Math.random() * 6,
          size: 20 + Math.random() * 20,
        })
      }

      // Generate 10 flowers
      for (let i = 15; i < 25; i++) {
        newItems.push({
          id: i,
          type: "flower",
          left: Math.random() * 100,
          delay: Math.random() * 8,
          duration: 10 + Math.random() * 8,
          size: 30 + Math.random() * 30,
          flowerImage: flowerImages[Math.floor(Math.random() * flowerImages.length)],
        })
      }

      setItems(newItems)
    }

    generateItems()
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float-up opacity-60"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            width: `${item.size}px`,
            height: `${item.size}px`,
          }}
        >
          {item.type === "heart" ? (
            <Heart
              className="w-full h-full text-primary fill-primary drop-shadow-lg"
              style={{
                filter: "drop-shadow(0 0 8px rgba(236, 72, 153, 0.4))",
              }}
            />
          ) : (
            <img
              src={item.flowerImage || "/placeholder.svg"}
              alt="Flower"
              className="w-full h-full object-contain drop-shadow-lg"
              style={{
                filter: "drop-shadow(0 0 8px rgba(236, 72, 153, 0.3))",
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}
