"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Store, MapPin, Phone, Mail, Shield, Edit2 } from "lucide-react";

export default function ProfilePage() {
  const { data: session } = useSession();
  const [editing, setEditing] = useState(false);

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-slate-500">Please sign in to view your profile</p>
      </div>
    );
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-black mb-8">My Profile</h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <Card className="mb-6 overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600" />
            <CardContent className="p-6 -mt-12">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
                <Avatar className="w-24 h-24 border-4 border-white dark:border-slate-950 shadow-xl">
                  <AvatarFallback className="text-3xl bg-blue-100 text-blue-700">
                    {user.name?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 mb-2">
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={user.userType === "WHOLESALE" ? "default" : "secondary"}>
                      {user.userType}
                    </Badge>
                    <Badge variant={user.status === "APPROVED" ? "success" : "warning"}>
                      {user.status}
                    </Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  {editing ? "Cancel" : "Edit"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs text-slate-500 uppercase tracking-wider">Full Name</Label>
                  <p className="font-semibold">{user.name}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-slate-500 uppercase tracking-wider">Mobile</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <p className="font-semibold">{user.mobile}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-slate-500 uppercase tracking-wider">Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <p className="font-semibold">{user.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs text-slate-500 uppercase tracking-wider">Street</Label>
                  <p className="font-semibold">{user.address || "Not provided"}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-slate-500 uppercase tracking-wider">City</Label>
                    <p className="font-semibold">{user.city || "-"}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-slate-500 uppercase tracking-wider">State</Label>
                    <p className="font-semibold">{user.state || "-"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {user.userType === "WHOLESALE" && (
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Store className="h-5 w-5 text-blue-600" />
                    Business Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-slate-500 uppercase tracking-wider">Shop Name</Label>
                    <p className="font-semibold">{user.shopName || "Not provided"}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-slate-500 uppercase tracking-wider">GST Number</Label>
                    <p className="font-semibold">{user.gstNumber || "Not provided"}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
