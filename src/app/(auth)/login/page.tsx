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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const login = useStore((state) => state.login);
  const [email, setEmail] = useState("john@farm.com");
  const [password, setPassword] = useState("farmer123");
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const success = login(email, password, role);
    
    if (success) {
      // Route based on role
      if (role === "farmer") {
        router.push("/dashboard");
      } else {
        router.push("/buyer");
      }
    } else {
      setError("Invalid email, password, or role. Please try again.");
    }
  };

  const handleTabChange = (value: string) => {
    setRole(value as "farmer" | "buyer");
    // Update default credentials based on role
    if (value === "farmer") {
      setEmail("john@farm.com");
      setPassword("farmer123");
    } else {
      setEmail("alice@market.com");
      setPassword("buyer123");
    }
    setError("");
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
        <CardTitle className="text-2xl text-center">Welcome back</CardTitle>
        <CardDescription className="text-center">
          Enter your email to sign in to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="farmer" className="w-full" onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="farmer">Farmer</TabsTrigger>
            <TabsTrigger value="buyer">Buyer</TabsTrigger>
          </TabsList>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <Button className="w-full" type="submit">
              Sign In
            </Button>
          </form>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2">
        <div className="text-sm text-center text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/register" className="underline underline-offset-4 hover:text-primary">
            Sign up
          </Link>
        </div>
        <div className="text-xs text-center text-muted-foreground">
            Farmer: john@farm.com / farmer123 | Buyer: alice@market.com / buyer123
        </div>
      </CardFooter>
    </Card>
  );
}
