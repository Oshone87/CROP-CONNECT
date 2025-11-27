"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import Image from "next/image";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const currentUser = useStore((state) => state.currentUser);

  // Hide navbar if user is logged in
  if (currentUser) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Image src="/logo.png" alt="Crop Connect" width={72} height={72} className="h-16 w-16" />
              
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/login" className="text-sm font-medium hover:text-primary">
              Marketplace
            </Link>
            <Link href="/login" className="text-sm font-medium hover:text-primary">
              AI Scan
            </Link>
            <Link href="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/login"
              className="block px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
            >
              Marketplace
            </Link>
            <Link
              href="/login"
              className="block px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
            >
              AI Scan
            </Link>
            <Link
              href="/login"
              className="block px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="block px-3 py-2 text-base font-medium hover:bg-muted rounded-md"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
