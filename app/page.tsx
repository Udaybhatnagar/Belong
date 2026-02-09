import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, MapPin, Share2, Sparkles, Globe, Heart } from 'lucide-react'
import { ViewerCounter } from './viewer-counter'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Ambient Background Pattern */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-md border-b border-border/50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Belong</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/discover">
              <Button variant="ghost" className="hidden sm:flex">How it works</Button>
            </Link>
            <Link href="/discover">
              <Button className="rounded-full shadow-md hover:shadow-primary/20 transition-all">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column */}
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">Beta Access Now Live</span>
                </div>
                
                <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight leading-[1.1] text-foreground">
                  See where you <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                    actually
                  </span> belong
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  Your birthday isn't just a date—it's a set of celestial coordinates. 
                  We map your essence to a physical location on Earth. 
                  Find your home away from home.
                </p>
              </div>

              {/* Action Area */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/discover">
                  <Button size="lg" className="h-14 px-8 rounded-2xl text-base font-bold shadow-xl shadow-primary/25 hover:scale-[1.02] transition-transform">
                    Find My Coordinates
                  </Button>
                </Link>
                <div className="flex items-center px-4">
                  <ViewerCounter />
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-border/50">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground">Global Reach</h3>
                  <p className="text-sm text-muted-foreground">Mapping to over 190 countries and islands.</p>
                </div>
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">Instant Share</h3>
                  <p className="text-sm text-muted-foreground">Generated aesthetic cards for your socials.</p>
                </div>
              </div>
            </div>

            {/* Right Column - Visual Mockup */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative bg-card border border-border/50 rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-500 hover:translate-y-[-4px]">
                <div className="aspect-[4/5] sm:aspect-square bg-slate-50 flex items-center justify-center p-8">
                  <div className="relative w-full max-w-xs aspect-square rounded-3xl bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-border/40 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Birth Origin</p>
                        <p className="text-xl font-black text-foreground">40.7128° N</p>
                        <p className="text-xl font-black text-foreground">74.0060° W</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="text-primary w-6 h-6" />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-primary rounded-full" />
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-dashed">
                        <span className="text-xs font-medium text-muted-foreground">Belonging Score</span>
                        <span className="text-xs font-bold text-primary">98.4%</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative "Floaties" */}
                  <div className="absolute top-12 right-12 animate-bounce duration-[3000ms]">
                    <div className="bg-white/90 backdrop-blur shadow-lg p-3 rounded-2xl border border-white">
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-bold text-lg tracking-tight">Belong</span>
            </div>
            
            <nav className="flex gap-8 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            </nav>

            <div className="text-sm text-muted-foreground">
              Built with precision by <span className="text-foreground font-semibold hover:text-primary transition-colors cursor-pointer">Uday Bhatnagar</span>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/20 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Belong Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}