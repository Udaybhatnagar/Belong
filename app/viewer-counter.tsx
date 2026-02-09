'use client'

import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'

export function ViewerCounter() {
  const [viewCount, setViewCount] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize view count from localStorage
    const stored = localStorage.getItem('belong_view_count')
    const current = stored ? parseInt(stored) + 1 : 1
    localStorage.setItem('belong_view_count', current.toString())
    
    // Simulate backend call - in production, this would hit a real API
    const views = Math.floor(Math.random() * 5000) + current + 1000
    setViewCount(views)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Eye className="w-4 h-4" />
        <span>Viewers loading...</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
      <Eye className="w-4 h-4" />
      <span>{viewCount?.toLocaleString() || '0'} visitors</span>
    </div>
  )
}
