"use client";

import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  User,
  CreditCard,
  MapPin,
  Package,
  Bell,
  Tag,
  HelpCircle,
  Shield,
  FileText,
  LogOut,
  ChevronRight
} from "lucide-react";

export default function BuyerSettingsPage() {
  const currentUser = useStore((state) => state.currentUser);
  const logout = useStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!currentUser) return null;

  const SettingsItem = ({ icon: Icon, title, onClick }: { icon: any; title: string; onClick?: () => void }) => (
    <div
      className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-muted-foreground" />
        <span className="font-medium">{title}</span>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </div>
  );

  return (
    <div className="space-y-6 max-w-3xl pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      {/* User Profile */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">{currentUser.name}</h2>
              <p className="text-muted-foreground">{currentUser.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Information */}
      <Card>
        <CardHeader>
          <CardTitle>User Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <SettingsItem icon={User} title="Personal Information" />
          <SettingsItem icon={Package} title="Order & Payment" />
          <SettingsItem icon={MapPin} title="Delivery Addresses" />
          <SettingsItem icon={CreditCard} title="Payment Methods" />
          <SettingsItem icon={Package} title="Order History" onClick={() => router.push("/buyer/orders")} />
        </CardContent>
      </Card>

      {/* Settings & Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Settings & Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Order Updates</Label>
              <p className="text-sm text-muted-foreground">Receive notifications about your orders</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Promotional Offers</Label>
              <p className="text-sm text-muted-foreground">Get notified about special deals</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Support & Legal */}
      <Card>
        <CardHeader>
          <CardTitle>Support & Legal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1">
          <SettingsItem icon={HelpCircle} title="Help Center" />
          <SettingsItem icon={Shield} title="Privacy Policy" />
          <SettingsItem icon={FileText} title="Terms of Service" />
        </CardContent>
      </Card>

      {/* Logout */}
      <Button variant="destructive" className="w-full" onClick={handleLogout}>
        <LogOut className="mr-2 h-4 w-4" />
        Log Out
      </Button>
    </div>
  );
}
