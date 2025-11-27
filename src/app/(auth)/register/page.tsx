"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const login = useStore((state) => state.login);
  
  // Buyer State
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPassword, setBuyerPassword] = useState("");
  const [buyerConfirmPassword, setBuyerConfirmPassword] = useState("");
  const [buyerAddress, setBuyerAddress] = useState("");
  const [buyerAgreed, setBuyerAgreed] = useState(false);

  // Farmer State
  const [farmerName, setFarmerName] = useState("");
  const [farmerPhone, setFarmerPhone] = useState("");
  const [farmerEmail, setFarmerEmail] = useState("");
  const [farmerPassword, setFarmerPassword] = useState("");
  const [farmerConfirmPassword, setFarmerConfirmPassword] = useState("");
  const [farmerAgreed, setFarmerAgreed] = useState(false);

  const handleRegister = (role: "buyer" | "farmer") => (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "buyer" && !buyerAgreed) return;
    if (role === "farmer" && !farmerAgreed) return;

    // Mock registration
    const email = role === "buyer" ? buyerEmail : farmerEmail;
    const password = role === "buyer" ? buyerPassword : farmerPassword;
    login(email, password, role);
    
    // Route based on role
    if (role === "farmer") {
      router.push("/dashboard");
    } else {
      router.push("/buyer");
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2 font-bold text-xl">
                <Image src="/logo.png" alt="Crop Connect" width={32} height={32} className="h-8 w-8" />
                Crop Connect
            </div>
        </div>
        <CardTitle className="text-2xl text-center">Create an account</CardTitle>
        <CardDescription className="text-center">
          Enter your information to get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buyer" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="buyer">Buyer</TabsTrigger>
            <TabsTrigger value="farmer">Farmer</TabsTrigger>
          </TabsList>
          
          <TabsContent value="buyer">
            <form onSubmit={handleRegister("buyer")} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="buyer-name">Full Name</Label>
                <Input 
                  id="buyer-name" 
                  placeholder="Enter your full name" 
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-phone">Phone Number</Label>
                <Input 
                  id="buyer-phone" 
                  type="tel"
                  placeholder="Enter your phone number" 
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-email">Email Address</Label>
                <Input 
                  id="buyer-email" 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-password">Create Password</Label>
                <Input 
                  id="buyer-password" 
                  type="password" 
                  placeholder="Enter a strong password"
                  value={buyerPassword}
                  onChange={(e) => setBuyerPassword(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-confirm-password">Confirm Password</Label>
                <Input 
                  id="buyer-confirm-password" 
                  type="password" 
                  placeholder="Confirm your password"
                  value={buyerConfirmPassword}
                  onChange={(e) => setBuyerConfirmPassword(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="buyer-address">Primary Delivery Address</Label>
                <Input 
                  id="buyer-address" 
                  placeholder="Enter your delivery address" 
                  value={buyerAddress}
                  onChange={(e) => setBuyerAddress(e.target.value)}
                  required 
                />
              </div>
              
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox 
                  id="buyer-terms" 
                  checked={buyerAgreed}
                  onChange={(e) => setBuyerAgreed(e.target.checked)}
                />
                <label
                  htmlFor="buyer-terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I agree to the Terms of Service & Privacy Policy.
                </label>
              </div>

              <Button className="w-full mt-4" type="submit" disabled={!buyerAgreed}>
                Create Account
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="farmer">
            <form onSubmit={handleRegister("farmer")} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="farmer-name">Full Name</Label>
                <Input 
                  id="farmer-name" 
                  placeholder="John Doe" 
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmer-phone">Phone Number</Label>
                <Input 
                  id="farmer-phone" 
                  type="tel"
                  placeholder="Enter your phone number" 
                  value={farmerPhone}
                  onChange={(e) => setFarmerPhone(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmer-email">Email Address</Label>
                <Input 
                  id="farmer-email" 
                  type="email" 
                  placeholder="Enter your email address" 
                  value={farmerEmail}
                  onChange={(e) => setFarmerEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmer-password">Create Password</Label>
                <Input 
                  id="farmer-password" 
                  type="password" 
                  placeholder="Enter a strong password"
                  value={farmerPassword}
                  onChange={(e) => setFarmerPassword(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="farmer-confirm-password">Confirm Password</Label>
                <Input 
                  id="farmer-confirm-password" 
                  type="password" 
                  placeholder="Confirm your password"
                  value={farmerConfirmPassword}
                  onChange={(e) => setFarmerConfirmPassword(e.target.value)}
                  required 
                />
              </div>
               <div className="flex items-center space-x-2 pt-2">
                <Checkbox 
                  id="farmer-terms" 
                  checked={farmerAgreed}
                  onChange={(e) => setFarmerAgreed(e.target.checked)}
                />
                <label
                  htmlFor="farmer-terms"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I agree to the Terms of Service & Privacy Policy.
                </label>
              </div>
              <Button className="w-full" type="submit" disabled={!farmerAgreed}>
                Create Account
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                or
                </span>
            </div>
        </div>

        <Button variant="outline" className="w-full" type="button">
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
            </svg>
            Continue with Google
        </Button>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        <div className="text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="underline underline-offset-4 hover:text-primary">
            Sign in
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
