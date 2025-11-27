import { CropListing } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CropCardProps {
  listing: CropListing;
}

export function CropCard({ listing }: CropCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-48 w-full">
        <Image
          src={listing.imageUrl}
          alt={listing.title}
          fill
          className="object-cover"
        />
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg">{listing.title}</CardTitle>
            <Badge variant="secondary">{listing.category}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {listing.description}
        </p>
        <div className="flex items-center text-sm text-muted-foreground mb-2">
            <MapPin className="h-4 w-4 mr-1" />
            {listing.location}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
            <User className="h-4 w-4 mr-1" />
            Farmer ID: {listing.farmerId}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center border-t pt-4">
        <div className="font-bold text-lg">
            ${listing.pricePerUnit.toFixed(2)} / {listing.unit}
        </div>
        <Link href={`/marketplace/${listing.id}`}>
          <Button size="sm">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
