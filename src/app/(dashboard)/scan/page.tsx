"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload, Camera, Loader2, Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";

// Dummy Data for Recent Scans
const RECENT_SCANS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1597916829826-7187671a7618?w=800&auto=format&fit=crop&q=60",
    disease: "Corn Leaf Blight",
    date: "2024-04-15",
    description: "Fungal disease causing elliptical gray-green lesions on leaves."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop&q=60",
    disease: "Healthy Wheat",
    date: "2024-04-14",
    description: "No disease detected. Crop is in good health."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&auto=format&fit=crop&q=60",
    disease: "Soybean Rust",
    date: "2024-04-12",
    description: "Serious fungal disease causing reddish-brown lesions."
  }
];

export default function ScanPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [selectedScan, setSelectedScan] = useState<typeof RECENT_SCANS[0] | null>(null);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate scan
    setTimeout(() => {
      setIsScanning(false);
      // In a real app, this would handle the result
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Crop Disease Scanner</h1>
        <p className="text-muted-foreground">Detect diseases instantly to protect your harvest.</p>
      </div>

      {/* Main Scan Section */}
      <Card className="border-2 border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 space-y-6">
          <div className="p-6 bg-green-50 rounded-full">
            <Camera className="h-12 w-12 text-green-600" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-xl font-semibold">Start a New Scan</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              Take a photo or upload an image of your crop to get an instant diagnosis.
            </p>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="px-8">Scan for Crop Disease</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Scan Crop</DialogTitle>
                <DialogDescription>
                  Choose how you want to provide the image.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <Button variant="outline" className="h-32 flex flex-col gap-2" onClick={handleScan} disabled={isScanning}>
                    <Camera className="h-8 w-8" />
                    Take Photo
                </Button>
                <Button variant="outline" className="h-32 flex flex-col gap-2" onClick={handleScan} disabled={isScanning}>
                    <Upload className="h-8 w-8" />
                    Upload Image
                </Button>
              </div>
              {isScanning && (
                  <div className="flex items-center justify-center py-4 text-green-600">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing image...
                  </div>
              )}
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Recent Scans Section */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Recent Scans</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {RECENT_SCANS.map((scan) => (
            <Card key={scan.id} className="overflow-hidden">
              <div className="relative h-48 w-full">
                <Image 
                  src={scan.image} 
                  alt={scan.disease} 
                  fill 
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-base">
                    {scan.disease}
                    <span className="text-xs font-normal text-muted-foreground">{scan.date}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => setSelectedScan(scan)}>
                            <Info className="mr-2 h-4 w-4" /> Learn More
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{scan.disease}</DialogTitle>
                            <DialogDescription>Scan Date: {scan.date}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="relative h-64 w-full rounded-md overflow-hidden">
                                <Image 
                                src={scan.image} 
                                alt={scan.disease} 
                                fill 
                                className="object-cover"
                                />
                            </div>
                            <p>{scan.description}</p>
                            <div className="bg-muted p-4 rounded-md">
                                <h4 className="font-semibold mb-2">Recommended Action</h4>
                                <p className="text-sm text-muted-foreground">
                                    {scan.disease.includes("Healthy") 
                                        ? "Continue monitoring regularly. No action needed." 
                                        : "Consult with a local agronomist. Consider applying appropriate fungicide if severity increases."}
                                </p>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
