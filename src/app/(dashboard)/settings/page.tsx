"use client";

import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Plus, X, CreditCard, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SettingsPage() {
  const currentUser = useStore((state) => state.currentUser);
  const logout = useStore((state) => state.logout);
  const router = useRouter();

  const [crops, setCrops] = useState(["Corn", "Soybeans", "Wheat"]);
  const [newCrop, setNewCrop] = useState("");

  const handleAddCrop = () => {
    if (newCrop && !crops.includes(newCrop)) {
      setCrops([...crops, newCrop]);
      setNewCrop("");
    }
  };

  const handleRemoveCrop = (crop: string) => {
    setCrops(crops.filter(c => c !== crop));
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!currentUser) return null;

  return (
    <div className="space-y-6 max-w-3xl pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <Button variant="destructive" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Log Out
        </Button>
      </div>

      {/* Personal Info */}
      <Card>
        <CardHeader>
            <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" defaultValue="Alex Johnson" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+1-202-555-0182" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="address">Location/Address</Label>
                <Input id="address" defaultValue="Green Valley, CA" />
            </div>
        </CardContent>
      </Card>

      {/* Farm Details */}
      <Card>
        <CardHeader>
            <CardTitle>Farm Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="farmName">Farm Name</Label>
                    <Input id="farmName" defaultValue="Sunrise Acres" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="farmSize">Farm Size (acres)</Label>
                    <Input id="farmSize" defaultValue="150" type="number" />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Main Crops Grown</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {crops.map(crop => (
                        <Badge key={crop} variant="secondary" className="text-sm py-1 px-3">
                            {crop}
                            <button onClick={() => handleRemoveCrop(crop)} className="ml-2 hover:text-destructive">
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    ))}
                </div>
                <div className="flex gap-2">
                    <Input 
                        placeholder="Add a crop..." 
                        value={newCrop} 
                        onChange={(e) => setNewCrop(e.target.value)}
                        className="max-w-[200px]"
                    />
                    <Button variant="outline" size="icon" onClick={handleAddCrop}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </CardContent>
      </Card>

      {/* Payout Methods */}
      <Card>
        <CardHeader>
            <CardTitle>Payout Methods</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-muted rounded-full">
                        <CreditCard className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-medium">Bank Account</p>
                        <p className="text-sm text-muted-foreground">ending in • • • • 1234</p>
                    </div>
                </div>
                <Button variant="ghost" size="sm">Edit</Button>
            </div>
            <Button variant="outline" className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Add New Method
            </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
            <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <Label className="text-base">New Marketplace Messages</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts when buyers contact you.</p>
                </div>
                <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <Label className="text-base">Crop Disease Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified about potential threats in your area.</p>
                </div>
                <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <Label className="text-base">Price Updates</Label>
                    <p className="text-sm text-muted-foreground">Weekly summary of market price changes.</p>
                </div>
                <Switch defaultChecked />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
