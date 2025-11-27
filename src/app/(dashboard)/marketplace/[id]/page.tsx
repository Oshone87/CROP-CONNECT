"use client";

import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, User, ArrowLeft, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const listings = useStore((state) => state.listings);
  const addToCart = useStore((state) => state.addToCart);
  
  const listing = listings.find((l) => l.id === params.id);

  if (!listing) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/marketplace">
        <Button variant="ghost" className="pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Marketplace
        </Button>
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative h-[400px] w-full rounded-lg overflow-hidden">
            <Image
                src={listing.imageUrl}
                alt={listing.title}
                fill
                className="object-cover"
            />
        </div>

        <div className="space-y-6">
            <div>
                <div className="flex justify-between items-start">
                    <h1 className="text-3xl font-bold">{listing.title}</h1>
                    <Badge className="text-lg px-3 py-1">{listing.category}</Badge>
                </div>
                <div className="flex items-center text-muted-foreground mt-2">
                    <MapPin className="h-4 w-4 mr-1" /> {listing.location}
                </div>
            </div>

            <div className="text-2xl font-bold">
                ${listing.pricePerUnit.toFixed(2)} <span className="text-sm font-normal text-muted-foreground">/ {listing.unit}</span>
            </div>

            <p className="text-lg text-muted-foreground">
                {listing.description}
            </p>

            <div className="bg-muted p-4 rounded-lg space-y-2">
                <div className="flex items-center font-medium">
                    <User className="h-4 w-4 mr-2" />
                    Sold by: Farmer {listing.farmerId}
                </div>
                <div className="text-sm text-muted-foreground">
                    Available Quantity: {listing.quantityAvailable} {listing.unit}s
                </div>
            </div>

            <div className="flex gap-4">
                <Button size="lg" className="w-full md:w-auto" onClick={() => addToCart(listing, 1)}>
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="w-full md:w-auto">
                    Contact Farmer
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
