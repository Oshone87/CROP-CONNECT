"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Truck, Minus, Plus, ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const listings = useStore((state) => state.listings);
  const addToCart = useStore((state) => state.addToCart);
  const [quantity, setQuantity] = useState(1);

  const listing = listings.find((l) => l.id === params.id);

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-muted-foreground mb-4">The product you're looking for doesn't exist.</p>
        <Button onClick={() => router.push("/buyer")}>Back to Marketplace</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(listing, quantity);
    router.push("/buyer/checkout");
  };

  const incrementQuantity = () => {
    if (quantity < listing.quantityAvailable) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="relative h-96 w-full rounded-lg overflow-hidden">
            <Image
              src={listing.imageUrl}
              alt={listing.title}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="flex gap-2">
            <Badge className="bg-green-600">USDA Organic</Badge>
            <Badge variant="outline">Just Harvested</Badge>
          </div>

          {/* Title and Price */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-green-600">
                ${listing.pricePerUnit.toFixed(2)}
              </span>
              <span className="text-muted-foreground">/ {listing.unit}</span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="font-medium">4.8</span>
            <span className="text-muted-foreground">(128 reviews)</span>
          </div>

          {/* Local Pickup */}
          <div className="flex items-center gap-2 text-sm">
            <Truck className="h-4 w-4 text-green-600" />
            <span className="font-medium">Local Pickup Available</span>
          </div>

          {/* Quantity Selector */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Quantity ({listing.unit}s)</span>
                  <span className="text-sm text-muted-foreground">
                    {listing.quantityAvailable} {listing.unit}s available
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={incrementQuantity}
                    disabled={quantity >= listing.quantityAvailable}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Farm Info */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Green Valley Farms</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{listing.location}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Farm</Button>
              </div>
            </CardContent>
          </Card>

          {/* Add to Cart Button */}
          <Button className="w-full" size="lg" onClick={handleAddToCart}>
            Add to Cart - ${(listing.pricePerUnit * quantity).toFixed(2)}
          </Button>
        </div>
      </div>

      {/* Description */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h2 className="text-xl font-semibold">Description</h2>
          <p className="text-muted-foreground leading-relaxed">
            {listing.description || "Our certified organic produce is bursting with rich, savory flavor, perfect for sauces, salsas, and roasting. Grown with sustainable practices and harvested at peak ripeness, they bring the taste of sunshine right to your kitchen."}
          </p>
          <div className="grid md:grid-cols-2 gap-4 pt-4">
            <div>
              <h3 className="font-semibold mb-2">Farming Practice</h3>
              <p className="text-sm text-muted-foreground">Certified USDA Organic, Pesticide-Free</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Harvest Date</h3>
              <p className="text-sm text-muted-foreground">Yesterday</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
