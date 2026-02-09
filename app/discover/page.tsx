'use client'

import React from "react"

import { useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MapPin, Share2, ArrowLeft, Copy, Download, Twitter, Facebook, Linkedin, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

// Dynamically import map component to avoid SSR issues
const MapComponent = dynamic(() => import('@/components/map-component'), {
  loading: () => <div className="w-full h-72 rounded-xl bg-muted animate-pulse" />,
  ssr: false,
})

interface Coordinates {
  lat: number
  lng: number
}

interface PlaceInfo {
  name: string
  region: string
  country: string
  description: string
  temperature: string
  timezone: string
  population: string
}

export default function DiscoverPage() {
  const [birthDate, setBirthDate] = useState('')
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [placeName, setPlaceName] = useState('')
  const [placeInfo, setPlaceInfo] = useState<PlaceInfo | null>(null)
  const [showShareCard, setShowShareCard] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  const generateCoordinates = (date: string) => {
    if (!date) return null

    // Generate deterministic coordinates from date
    const dateObj = new Date(date)
    const dayOfYear = Math.floor((dateObj.getTime() - new Date(dateObj.getFullYear(), 0, 0).getTime()) / 86400000)
    const month = dateObj.getMonth() + 1
    const day = dateObj.getDate()

    // Create a seed based on the date
    const seed = dayOfYear + (month * 100) + (day * 10000)

    // Generate latitude (-90 to 90) and longitude (-180 to 180)
    const lat = ((seed % 18000) - 9000) / 100
    const lng = ((seed % 36000) - 18000) / 100

    return { lat: parseFloat(lat.toFixed(4)), lng: parseFloat(lng.toFixed(4)) }
  }

  const generatePlaceName = (lat: number, lng: number) => {
    const places = [
      { lat: 40.7128, lng: -74.006, name: 'New York City', country: 'USA', region: 'North America' },
      { lat: 51.5074, lng: -0.1278, name: 'London', country: 'United Kingdom', region: 'Europe' },
      { lat: 48.8566, lng: 2.3522, name: 'Paris', country: 'France', region: 'Europe' },
      { lat: 35.6762, lng: 139.6503, name: 'Tokyo', country: 'Japan', region: 'Asia' },
      { lat: -33.8688, lng: 151.2093, name: 'Sydney', country: 'Australia', region: 'Oceania' },
      { lat: 37.7749, lng: -122.4194, name: 'San Francisco', country: 'USA', region: 'North America' },
      { lat: -23.5505, lng: -46.6333, name: 'São Paulo', country: 'Brazil', region: 'South America' },
      { lat: 19.076, lng: 72.8479, name: 'Mumbai', country: 'India', region: 'Asia' },
      { lat: 30.0444, lng: 31.2357, name: 'Cairo', country: 'Egypt', region: 'Africa' },
      { lat: 55.7558, lng: 37.6173, name: 'Moscow', country: 'Russia', region: 'Europe/Asia' },
    ]

    // Find the closest place
    let closest = places[0]
    let minDist = Infinity

    places.forEach((place) => {
      const dist = Math.sqrt(Math.pow(lat - place.lat, 2) + Math.pow(lng - place.lng, 2))
      if (dist < minDist) {
        minDist = dist
        closest = place
      }
    })

    // Add some variation based on coordinates
    const coordHash = Math.abs(Math.sin(lat * lng) * 10000) % 100
    const offset = Math.floor(coordHash) % 5
    const regions = ['North', 'South', 'East', 'West', 'Central']

    return `${regions[offset]} of ${closest.name}, ${closest.country}`
  }

  const generatePlaceInfo = (lat: number, lng: number): PlaceInfo => {
    const places = [
      { 
        lat: 40.7128, lng: -74.006, 
        name: 'New York City', country: 'USA', region: 'Manhattan',
        description: 'The city that never sleeps, a vibrant metropolis with endless possibilities.',
        temperature: '8-15°C',
        timezone: 'EST',
        population: '8.3 Million'
      },
      { 
        lat: 51.5074, lng: -0.1278, 
        name: 'London', country: 'United Kingdom', region: 'Greater London',
        description: 'A historic city blending tradition with modernity, rich in culture and heritage.',
        temperature: '7-14°C',
        timezone: 'GMT',
        population: '9 Million'
      },
      { 
        lat: 48.8566, lng: 2.3522, 
        name: 'Paris', country: 'France', region: 'Île-de-France',
        description: 'The city of light, romance, and art - a timeless destination for dreamers.',
        temperature: '6-13°C',
        timezone: 'CET',
        population: '2.2 Million'
      },
      { 
        lat: 35.6762, lng: 139.6503, 
        name: 'Tokyo', country: 'Japan', region: 'Kanto',
        description: 'A futuristic metropolis where ancient traditions meet cutting-edge technology.',
        temperature: '5-15°C',
        timezone: 'JST',
        population: '14 Million'
      },
      { 
        lat: -33.8688, lng: 151.2093, 
        name: 'Sydney', country: 'Australia', region: 'New South Wales',
        description: 'A harbor city famous for its stunning beaches and iconic landmarks.',
        temperature: '17-26°C',
        timezone: 'AEDT',
        population: '5.3 Million'
      },
      { 
        lat: 37.7749, lng: -122.4194, 
        name: 'San Francisco', country: 'USA', region: 'California',
        description: 'Innovation hub with stunning golden gate views and progressive spirit.',
        temperature: '9-18°C',
        timezone: 'PST',
        population: '870K'
      },
      { 
        lat: -23.5505, lng: -46.6333, 
        name: 'São Paulo', country: 'Brazil', region: 'Southeast',
        description: 'South America\'s largest city, pulsing with energy, art, and culture.',
        temperature: '18-28°C',
        timezone: 'BRT',
        population: '12 Million'
      },
      { 
        lat: 19.076, lng: 72.8479, 
        name: 'Mumbai', country: 'India', region: 'Maharashtra',
        description: 'The city of dreams with Bollywood glamour and entrepreneurial spirit.',
        temperature: '20-32°C',
        timezone: 'IST',
        population: '20.9 Million'
      },
      { 
        lat: 30.0444, lng: 31.2357, 
        name: 'Cairo', country: 'Egypt', region: 'Cairo Governorate',
        description: 'Ancient civilization\'s heart, blending pharaonic history with modern life.',
        temperature: '12-25°C',
        timezone: 'EET',
        population: '21 Million'
      },
      { 
        lat: 55.7558, lng: 37.6173, 
        name: 'Moscow', country: 'Russia', region: 'Central',
        description: 'Russia\'s capital, a grand city of onion domes, red squares, and history.',
        temperature: '-5-8°C',
        timezone: 'MSK',
        population: '12.6 Million'
      },
    ]

    // Find the closest place
    let closest = places[0]
    let minDist = Infinity

    places.forEach((place) => {
      const dist = Math.sqrt(Math.pow(lat - place.lat, 2) + Math.pow(lng - place.lng, 2))
      if (dist < minDist) {
        minDist = dist
        closest = place
      }
    })

    return {
      name: closest.name,
      region: closest.region,
      country: closest.country,
      description: closest.description,
      temperature: closest.temperature,
      timezone: closest.timezone,
      population: closest.population,
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (birthDate) {
      const coords = generateCoordinates(birthDate)
      if (coords) {
        setCoordinates(coords)
        setPlaceName(generatePlaceName(coords.lat, coords.lng))
        setPlaceInfo(generatePlaceInfo(coords.lat, coords.lng))
        setShowShareCard(false)
      }
    }
  }

  const handleShare = () => {
    setShowShareCard(true)
  }

  const copyToClipboard = () => {
    const text = `I found my place on Earth! 📍 ${coordinates?.lat}, ${coordinates?.lng} - ${placeName} 🌍 Find yours at Belong`
    navigator.clipboard.writeText(text)
  }

  const downloadCard = async () => {
    if (!cardRef.current) return
    
    try {
      setIsDownloading(true)
      const { default: html2canvas } = await import('html2canvas')
      
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#f5f5f5',
        scale: 2,
        useCORS: true,
        allowTaint: true,
      })
      
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = `belong-${placeInfo?.name?.replace(/\s+/g, '-').toLowerCase()}.png`
      link.click()
    } catch (error) {
      console.error('Error downloading card:', error)
      alert('Failed to download card. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  const shareOnSocial = (platform: string) => {
    const text = `I found my place on Earth! 📍 ${placeInfo?.name}, ${placeInfo?.country}`
    const hashTag = '#BelongEarth #Discovery'
    const url = 'https://belong.earth'

    let shareUrl = ''
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text + ' - ' + placeInfo?.description)}&url=${encodeURIComponent(url)}&hashtags=${encodeURIComponent('BelongEarth,Discovery')}`
        break
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text + ' See where you belong!')}`
        break
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        break
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(text + '\n\n' + placeInfo?.description + '\n\nSee where you belong: ' + url)}`
        break
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <ArrowLeft className="w-5 h-5 text-foreground" />
            <span className="font-semibold text-foreground">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-foreground">Belong</span>
          </div>
          <div className="w-12" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <Card className="p-8 sticky top-24 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Discover Your Place</h2>
                <p className="text-muted-foreground">Enter your date of birth to find your belonging place on Earth.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="birthDate" className="text-foreground font-medium">
                    Date of Birth
                  </Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white gap-2"
                  size="lg"
                >
                  <MapPin className="w-5 h-5" />
                  Find My Place
                </Button>
              </form>

              {coordinates && placeInfo && (
                <div className="space-y-4 pt-6 border-t border-border">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 rounded-lg p-5 space-y-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-primary font-semibold">Your Belonging Place</p>
                      <p className="text-xl font-bold text-foreground mt-1">{placeInfo.name}</p>
                      <p className="text-sm text-muted-foreground">{placeInfo.country}</p>
                    </div>
                    
                    <div className="space-y-2 bg-white/50 dark:bg-black/20 rounded p-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="font-mono font-semibold text-foreground">
                          {coordinates.lat}° N, {coordinates.lng}° E
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{placeInfo.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/30 dark:bg-black/30 rounded p-2">
                        <p className="text-muted-foreground">Temperature</p>
                        <p className="font-semibold text-foreground">{placeInfo.temperature}</p>
                      </div>
                      <div className="bg-white/30 dark:bg-black/30 rounded p-2">
                        <p className="text-muted-foreground">Population</p>
                        <p className="font-semibold text-foreground">{placeInfo.population}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button
                      onClick={handleShare}
                      variant="default"
                      className="w-full bg-accent hover:bg-accent/90 text-white gap-2"
                    >
                      <Share2 className="w-5 h-5" />
                      Share Your Place
                    </Button>
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      className="w-full gap-2 bg-transparent"
                    >
                      <Copy className="w-5 h-5" />
                      Copy Text
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column - Map & Card */}
          <div className="lg:col-span-2 space-y-8">
            {/* Map Section */}
            <div className="rounded-xl overflow-hidden">
              {coordinates ? (
                <MapComponent lat={coordinates.lat} lng={coordinates.lng} />
              ) : (
                <div className="w-full h-72 bg-muted rounded-xl flex items-center justify-center text-muted-foreground border-2 border-primary/20">
                  <div className="text-center space-y-2">
                    <MapPin className="w-12 h-12 mx-auto opacity-50" />
                    <p>Enter your birth date to see your place on the map</p>
                  </div>
                </div>
              )}
            </div>

            {/* Share Card Section */}
            {showShareCard && coordinates && placeInfo && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Share Your Discovery</h3>
                  <p className="text-muted-foreground">Let your friends know where you belong!</p>
                </div>

                {/* Beautiful Social Card - Dark Theme */}
                <Card 
                  ref={cardRef}
                  className="overflow-hidden border-2 border-primary/50 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
                >
                  <div className="relative overflow-hidden p-6 lg:p-8">
                    {/* Decorative gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 pointer-events-none" />
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/30 rounded-full blur-3xl opacity-20" />
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/30 rounded-full blur-3xl opacity-20" />

                    <div className="relative z-10 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <p className="text-xs font-bold text-primary tracking-widest">BELONG</p>
                        </div>
                      </div>

                      {/* Place Info */}
                      <div className="space-y-3">
                        <div>
                          <p className="text-2xl lg:text-3xl font-bold text-white">{placeInfo.name}</p>
                          <p className="text-sm text-slate-300">{placeInfo.country}</p>
                        </div>
                        
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                            <p className="font-mono font-bold text-white text-sm">
                              {coordinates.lat.toFixed(4)}°, {coordinates.lng.toFixed(4)}°
                            </p>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">{placeInfo.description}</p>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="pt-2">
                        <p className="text-xs text-slate-300">Discover where you belong • belong.earth</p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Social Media Buttons */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">Share on social media</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => shareOnSocial('twitter')}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white gap-2 rounded-lg"
                    >
                      <Twitter className="w-5 h-5" />
                      <span className="hidden sm:inline">Twitter</span>
                    </Button>
                    <Button
                      onClick={() => shareOnSocial('facebook')}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-lg"
                    >
                      <Facebook className="w-5 h-5" />
                      <span className="hidden sm:inline">Facebook</span>
                    </Button>
                    <Button
                      onClick={() => shareOnSocial('linkedin')}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white gap-2 rounded-lg"
                    >
                      <Linkedin className="w-5 h-5" />
                      <span className="hidden sm:inline">LinkedIn</span>
                    </Button>
                    <Button
                      onClick={() => shareOnSocial('whatsapp')}
                      className="w-full bg-green-500 hover:bg-green-600 text-white gap-2 rounded-lg"
                    >
                      <Globe className="w-5 h-5" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </Button>
                  </div>
                </div>

                {/* Additional Actions */}
                <div className="space-y-2">
                  <Button
                    onClick={copyToClipboard}
                    variant="outline"
                    className="w-full gap-2 bg-transparent hover:bg-muted border-border"
                  >
                    <Copy className="w-5 h-5" />
                    Copy Share Text
                  </Button>
                  <Button
                    onClick={downloadCard}
                    disabled={isDownloading}
                    className="w-full gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-5 h-5" />
                    {isDownloading ? 'Downloading...' : 'Download Card as Image'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
