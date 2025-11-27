"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, MapPin, Package, DollarSign } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import Image from "next/image";

// Dummy Data for Listings
const INITIAL_LISTINGS = [
  {
    id: 1,
    name: "Organic Sweet Corn",
    quantity: "500 kg",
    price: "$2.50/kg",
    location: "Green Valley, CA",
    description: "Freshly harvested sweet corn, grown without pesticides. Perfect for local markets.",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    name: "Red Potatoes",
    quantity: "1000 kg",
    price: "$1.20/kg",
    location: "Green Valley, CA",
    description: "High-quality red potatoes, ideal for roasting and boiling.",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 3,
    name: "Soybeans",
    quantity: "2 tons",
    price: "$550/ton",
    location: "Green Valley, CA",
    description: "Non-GMO soybeans, ready for processing or feed.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 4,
    name: "Wheat Grain",
    quantity: "5 tons",
    price: "$300/ton",
    location: "Green Valley, CA",
    description: "Hard red winter wheat, high protein content.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 5,
    name: "Tomatoes",
    quantity: "200 kg",
    price: "$3.00/kg",
    location: "Green Valley, CA",
    description: "Vine-ripened tomatoes, bursting with flavor.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: 6,
    name: "Carrots",
    quantity: "300 kg",
    price: "$1.50/kg",
    location: "Green Valley, CA",
    description: "Crunchy and sweet organic carrots.",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=800&auto=format&fit=crop&q=60"
  }
];

export default function ListingsPage() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form State
  const [newName, setNewName] = useState("");
  const [newQuantity, setNewQuantity] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    const newListing = {
      id: listings.length + 1,
      name: newName,
      quantity: newQuantity,
      price: newPrice,
      location: newLocation,
      description: newDescription,
      image: imagePreview || "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop&q=60"
    };
    setListings([newListing, ...listings]);
    setIsDialogOpen(false);
    // Reset form
    setNewName("");
    setNewQuantity("");
    setNewPrice("");
    setNewLocation("");
    setNewDescription("");
    setImagePreview(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Active Listings</h1>
          <p className="text-muted-foreground">Manage your crops currently for sale.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add New Crop
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Listing</DialogTitle>
              <DialogDescription>
                Enter the details of the crop you want to sell.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddListing} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Crop Name</Label>
                  <Input id="name" placeholder="e.g. Corn" value={newName} onChange={(e) => setNewName(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input id="quantity" placeholder="e.g. 500 kg" value={newQuantity} onChange={(e) => setNewQuantity(e.target.value)} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price</Label>
                  <Input id="price" placeholder="e.g. $2.50/kg" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g. Green Valley" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe your crop..." value={newDescription} onChange={(e) => setNewDescription(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Crop Image</Label>
                <Input 
                  id="image" 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="cursor-pointer"
                />
                {imagePreview && (
                  <div className="relative w-full h-40 mt-2 rounded-lg overflow-hidden border">
                    <Image 
                      src={imagePreview} 
                      alt="Preview" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button type="submit">Create Listing</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <Card key={listing.id} className="overflow-hidden flex flex-col">
            <div className="relative h-48 w-full">
              <Image 
                src={listing.image} 
                alt={listing.name} 
                fill 
                className="object-cover"
              />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{listing.name}</CardTitle>
                <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                  {listing.price}
                </span>
              </div>
              <CardDescription className="flex items-center mt-1">
                <MapPin className="h-3 w-3 mr-1" /> {listing.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {listing.description}
              </p>
              <div className="flex items-center text-sm font-medium">
                <Package className="h-4 w-4 mr-2 text-muted-foreground" />
                {listing.quantity} available
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button variant="outline" className="w-full">Edit Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
