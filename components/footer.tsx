import Link from "next/link"
import { Shield, Twitter, Linkedin, Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl mb-4">
              <Shield className="h-6 w-6" />
              Poritimes
            </Link>
            <p className="text-primary-foreground/80 mb-4 max-w-md leading-relaxed">
              Navigate the digital world with confidence. Your trusted source for cybersecurity insights, networking
              tutorials, and digital security best practices.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Github className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/articles"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/learning"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Learning Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/threat-alerts"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Threat Alerts
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/newsletter"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Newsletter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 Poritimes. All rights reserved. Built with security in mind.
          </p>
        </div>
      </div>
    </footer>
  )
}
