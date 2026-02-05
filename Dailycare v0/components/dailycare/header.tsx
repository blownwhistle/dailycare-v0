"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import BrandLogo from "@/components/dailycare/brand-logo"

const navItems = [
  { href: "#service", label: "서비스 소개" },
  { href: "#process", label: "복지사 선발 과정" },
  { href: "#faq", label: "FAQ" },
  { href: "#matching", label: "매칭" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")

  useEffect(() => {
    const sectionIds = ["service", "process", "faq", "matching"]
    
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-1">
          <span className="-mt-1">
            <BrandLogo />
          </span>
          <span className="text-xl font-bold text-[#191F28]">Dailycare</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3 py-1.5 text-sm font-medium transition-colors ${
                activeSection === item.href
                  ? "text-[#191F28]"
                  : "text-[#4B5563] hover:text-[#191F28]"
              }`}
            >
              {activeSection === item.href && (
                <span className="absolute inset-0 rounded-md bg-[#FFD02E]" />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button 
            className="bg-[#FFD02E] font-semibold text-[#191F28] hover:bg-[#FFD02E]/90"
          >
            매칭 시작하기
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="메뉴 열기"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6 text-[#191F28]" />
          ) : (
            <Menu className="h-6 w-6 text-[#191F28]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative block py-3 text-base font-medium transition-colors ${
                  activeSection === item.href
                    ? "text-[#191F28]"
                    : "text-[#4B5563] hover:text-[#191F28]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {activeSection === item.href && (
                  <span className="absolute inset-y-1 left-0 w-1 rounded-r-full bg-[#FFD02E]" />
                )}
                <span className="relative pl-3">{item.label}</span>
              </Link>
            ))}
            <Button 
              className="mt-4 w-full bg-[#FFD02E] font-semibold text-[#191F28] hover:bg-[#FFD02E]/90"
            >
              매칭 시작하기
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
