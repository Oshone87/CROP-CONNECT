"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddListingPage() {
  const router = useRouter();
  const addListing = useStore((state) => state.addListing);
  const currentUser = useStore((state) => state.currentUser);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    addListing({
      id: Math.random().toString(),
      farmerId: currentUser.id,
      title,
      category,
      pricePerUnit: parseFloat(price),
      unit,
      quantityAvailable: parseInt(quantity),
      description,
      imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80", // Placeholder
      location: currentUser.location || "Unknown",
      createdAt: new Date().toISOString(),
    });

    router.push("/dashboard");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <h2 className="text-3xl font-bold tracking-tight">Add New Listing</h2>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Listing Details</CardTitle>
            <CardDescription>Fill in the details about your crop.</CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input 
                        id="title" 
                        placeholder="e.g. Organic Sweet Corn" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select value={category} onValueChange={setCategory} required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Vegetables">Vegetables</SelectItem>
                                <SelectItem value="Fruits">Fruits</SelectItem>
                                <SelectItem value="Grains">Grains</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity Available</Label>
                        <Input 
                            id="quantity" 
                            type="number" 
                            placeholder="e.g. 500" 
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="price">Price per Unit ($)</Label>
                        <Input 
                            id="price" 
                            type="number" 
                            step="0.01" 
                            placeholder="0.00" 
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="unit">Unit</Label>
                        <Input 
                            id="unit" 
                            placeholder="e.g. kg, lb, bushel" 
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                        id="description" 
                        placeholder="Describe your crop..." 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div className="flex justify-end gap-4">
                    <Link href="/dashboard">
                        <Button variant="outline" type="button">Cancel</Button>
                    </Link>
                    <Button type="submit">Create Listing</Button>
                </div>
            </form>
        </CardContent>
      </Card>
    </div>
  );
}
