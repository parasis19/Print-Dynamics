"use client"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="font-serif font-bold text-sm text-primary-foreground">PD</span>
              </div>
              <span className="font-serif font-bold text-lg">Print Dynamic</span>
            </div>
            <p className="text-background/80 text-sm max-w-xs">
              Innovators in specialized printing inks with 1500+ formulations
            </p>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/80 text-sm">
            © 2025 Print Dynamic. All rights reserved. | Crafted with precision and innovation
          </p>
        </div>
      </div>
    </footer>
  )
}
