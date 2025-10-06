"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.1 // Set volume to 30%
    }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-card/90 backdrop-blur-sm p-3 rounded-full shadow-lg border-2 border-primary/20">
      <audio ref={audioRef} loop>
        <source src="/MADRECITA MIA - LOS GENIOS (VIDEO OFICIAL).mp4(MP3_160K) (mp3cut.net) (1).mp3" type="audio/mpeg" />
      </audio>

      <Button
        onClick={togglePlay}
        size="icon"
        variant="ghost"
        className="h-10 w-10 rounded-full hover:bg-primary/20 transition-colors"
      >
        {isPlaying ? <Pause className="h-5 w-5 text-primary" /> : <Play className="h-5 w-5 text-primary" />}
      </Button>

      <Button
        onClick={toggleMute}
        size="icon"
        variant="ghost"
        className="h-10 w-10 rounded-full hover:bg-primary/20 transition-colors"
      >
        {isMuted ? <VolumeX className="h-5 w-5 text-primary" /> : <Volume2 className="h-5 w-5 text-primary" />}
      </Button>

      <span className="text-sm text-foreground/70 font-medium px-2">TE QUIERO MUCHO MAMITA</span>
    </div>
  )
}
