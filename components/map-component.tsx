'use client'

import { useEffect, useRef } from 'react'
import { MapPin } from 'lucide-react'

interface MapComponentProps {
  lat: number
  lng: number
}

export default function MapComponent({ lat, lng }: MapComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    // Dynamically load Leaflet
    const loadMap = async () => {
      if (mapRef.current) return

      // Add Leaflet CSS
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'
      document.head.appendChild(link)

      // Add Leaflet JS
      const script = document.createElement('script')
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'
      script.onload = () => {
        const L = (window as any).L

        if (containerRef.current && !mapRef.current) {
          // Initialize map
          const map = L.map(containerRef.current).setView([lat, lng], 6)

          // Add OpenStreetMap tiles
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19,
          }).addTo(map)

          // Add marker with custom popup
          const marker = L.marker([lat, lng], {
            icon: L.icon({
              iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236B46C1" width="32" height="32"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5z"/></svg>',
              iconSize: [32, 32],
              iconAnchor: [16, 32],
              popupAnchor: [0, -32],
            }),
          }).addTo(map)

          marker.bindPopup(`
            <div style="text-align: center; padding: 8px;">
              <p style="margin: 4px 0; font-weight: bold; color: #1a1a1a;">Your Belonging Place</p>
              <p style="margin: 4px 0; font-size: 12px; color: #666;">
                ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E
              </p>
            </div>
          `)

          marker.openPopup()

          mapRef.current = map
        }
      }
      document.head.appendChild(script)
    }

    loadMap()

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [lat, lng])

  return (
    <div
      ref={containerRef}
      className="w-full h-72 rounded-xl overflow-hidden border-2 border-primary/20 shadow-lg"
      style={{
        background: 'linear-gradient(135deg, #f3f0ff 0%, #e0e7ff 100%)',
      }}
    />
  )
}
