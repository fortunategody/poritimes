import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Mail } from "lucide-react"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-2 font-heading font-bold text-2xl">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-primary">Poritimes</span>
            </Link>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Mail className="h-12 w-12 text-secondary" />
              </div>
              <CardTitle className="text-2xl font-heading">Check Your Email</CardTitle>
              <CardDescription>
                We've sent you a confirmation link to verify your account and complete your registration.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Please check your email and click the confirmation link to activate your Poritimes account. Once
                confirmed, you'll have full access to our cybersecurity resources and learning materials.
              </p>
              <div className="space-y-2">
                <Link href="/auth/login">
                  <Button className="w-full">Continue to Sign In</Button>
                </Link>
                <Link href="/">
                  <Button variant="ghost" className="w-full">
                    Back to Homepage
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
