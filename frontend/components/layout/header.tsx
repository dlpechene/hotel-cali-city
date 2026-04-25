'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, User, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
              <span className="text-xl font-bold text-accent-foreground">S</span>
            </div>
            <span className="text-xl font-bold">StayBook</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/search" className="text-sm font-medium hover:text-accent transition-colors">
              Hotels
            </Link>
            <Link href="/profile" className="text-sm font-medium hover:text-accent transition-colors">
              My Bookings
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground">
                  <User className="mr-2 h-4 w-4" />
                  Account
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/profile">My Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile">My Reservations</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin">Admin Panel</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <LogIn className="mr-2 h-4 w-4" />
              Sign In
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-primary-foreground/20 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/search" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
                Hotels
              </Link>
              <Link href="/profile" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
                My Bookings
              </Link>
              <Link href="/admin" className="text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>
                Admin Panel
              </Link>
              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                  Sign In
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
