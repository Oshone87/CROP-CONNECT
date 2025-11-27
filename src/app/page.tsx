import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Sprout, ShieldCheck, Users, BarChart3, HelpCircle, Wheat, Tractor, Leaf, Sun, CloudRain } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-24 md:py-32 lg:py-40 xl:py-48 flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop"
              alt="Farm Field"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>

          <div className="container px-4 md:px-6 relative z-10 text-center">
            <div className="space-y-6 max-w-3xl mx-auto">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-md">
                Empowering Farmers, <span className="text-green-400">Connecting Markets</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl lg:text-2xl font-medium drop-shadow-sm">
                The all-in-one platform for modern agriculture. Sell your crops directly to buyers and protect your harvest with AI-powered disease detection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-green-600 hover:bg-green-700 border-none">
                    Get Started Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/dashboard/marketplace">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
                    Browse Marketplace
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 bg-green-50 border-b">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-green-700">10k+</h3>
                        <p className="text-sm text-muted-foreground font-medium">Active Farmers</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-green-700">$5M+</h3>
                        <p className="text-sm text-muted-foreground font-medium">Traded Volume</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-green-700">50+</h3>
                        <p className="text-sm text-muted-foreground font-medium">Crop Varieties</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-green-700">98%</h3>
                        <p className="text-sm text-muted-foreground font-medium">Satisfaction Rate</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Trusted By Section */}
        <section className="w-full py-12 bg-white border-b">
            <div className="container px-4 md:px-6">
                <p className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider">
                    Trusted by industry leaders
                </p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center justify-center gap-2 font-bold text-xl text-gray-600">
                        <Wheat className="h-8 w-8 text-green-600" />
                        <span>AgriCorp</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 font-bold text-xl text-gray-600">
                        <Tractor className="h-8 w-8 text-blue-600" />
                        <span>FarmTech</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 font-bold text-xl text-gray-600">
                        <Leaf className="h-8 w-8 text-green-500" />
                        <span>NatureGrow</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 font-bold text-xl text-gray-600">
                        <Sun className="h-8 w-8 text-orange-500" />
                        <span>SunHarvest</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 font-bold text-xl text-gray-600">
                        <CloudRain className="h-8 w-8 text-blue-400" />
                        <span>PureWater</span>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Grid */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">Everything you need to grow</h2>
                <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                    From planting to selling, Crop Connect provides the tools you need to succeed in modern farming.
                </p>
            </div>
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
                <div className="p-4 bg-green-100 rounded-full">
                    <Sprout className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold">Direct Marketplace</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Connect directly with buyers. List your crops, set your prices, and manage orders without middlemen taking a cut.
                </p>
                <ul className="text-sm text-left space-y-2 w-full pt-4">
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-green-500"/> Zero commission fees</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-green-500"/> Instant payments</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-green-500"/> Verified buyers</li>
                </ul>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
                <div className="p-4 bg-blue-100 rounded-full">
                    <ShieldCheck className="h-10 w-10 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold">AI Disease Detection</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Instantly identify crop diseases using our advanced AI. Simply upload a photo and get immediate treatment recommendations.
                </p>
                <ul className="text-sm text-left space-y-2 w-full pt-4">
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-blue-500"/> 99% accuracy rate</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-blue-500"/> Instant results</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-blue-500"/> Expert treatment guides</li>
                </ul>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
                <div className="p-4 bg-orange-100 rounded-full">
                    <Users className="h-10 w-10 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold">Farmer Community</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Join a thriving community of farmers. Share knowledge, discuss market trends, and get advice from experts.
                </p>
                <ul className="text-sm text-left space-y-2 w-full pt-4">
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-orange-500"/> Expert forums</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-orange-500"/> Local meetups</li>
                    <li className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-2 text-orange-500"/> Knowledge base</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">How It Works</h2>
                    <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                        Simple steps to get started with Crop Connect.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="relative flex flex-col items-center text-center">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-6">1</div>
                        <h3 className="text-xl font-bold mb-2">Create Account</h3>
                        <p className="text-muted-foreground">Sign up as a farmer or buyer in less than 2 minutes.</p>
                    </div>
                    <div className="relative flex flex-col items-center text-center">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-6">2</div>
                        <h3 className="text-xl font-bold mb-2">List or Browse</h3>
                        <p className="text-muted-foreground">Farmers list crops; buyers browse fresh produce.</p>
                    </div>
                    <div className="relative flex flex-col items-center text-center">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-6">3</div>
                        <h3 className="text-xl font-bold mb-2">Connect & Trade</h3>
                        <p className="text-muted-foreground">Chat directly, agree on terms, and complete the trade.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-4">Frequently Asked Questions</h2>
                </div>
                <div className="grid gap-6">
                    <div className="p-6 border rounded-lg hover:bg-muted/50 transition-colors">
                        <h3 className="flex items-center text-lg font-bold mb-2">
                            <HelpCircle className="h-5 w-5 mr-2 text-primary"/>
                            Is Crop Connect free to use?
                        </h3>
                        <p className="text-muted-foreground ml-7">Yes, signing up and listing crops is completely free. We believe in empowering farmers without upfront costs.</p>
                    </div>
                    <div className="p-6 border rounded-lg hover:bg-muted/50 transition-colors">
                        <h3 className="flex items-center text-lg font-bold mb-2">
                            <HelpCircle className="h-5 w-5 mr-2 text-primary"/>
                            How accurate is the disease detection?
                        </h3>
                        <p className="text-muted-foreground ml-7">Our AI model is trained on millions of plant images and achieves over 99% accuracy for common crop diseases.</p>
                    </div>
                    <div className="p-6 border rounded-lg hover:bg-muted/50 transition-colors">
                        <h3 className="flex items-center text-lg font-bold mb-2">
                            <HelpCircle className="h-5 w-5 mr-2 text-primary"/>
                            How do payments work?
                        </h3>
                        <p className="text-muted-foreground ml-7">Payments are handled directly between buyer and seller. We provide the platform to connect and communicate.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
              Ready to transform your farming?
            </h2>
            <p className="mx-auto max-w-[600px] text-green-100 md:text-xl mb-8">
              Join thousands of farmers who are already using Crop Connect to grow better and sell smarter.
            </p>
            <Link href="/register">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                    Join Crop Connect Today
                </Button>
            </Link>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-muted/20">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 Crop Connect. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
