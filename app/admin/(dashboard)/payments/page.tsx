"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { CreditCard, Phone, Upload } from "lucide-react";

export default function AdminPaymentsPage() {
  const [upiQrImage, setUpiQrImage] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [upiId, setUpiId] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await fetch("/api/admin/payment-settings");
    const data = await res.json();
    if (data) {
      setUpiQrImage(data.upiQrImage || "");
      setWhatsappNumber(data.whatsappNumber || "");
      setUpiId(data.upiId || "");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    setUpiQrImage(data.url);
    setUploading(false);
  };

  const handleSave = async () => {
    await fetch("/api/admin/payment-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ upiQrImage, whatsappNumber, upiId }),
    });
    alert("Payment settings saved!");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-4xl font-black">Payment Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            UPI QR Code
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upiQrImage && (
            <div className="relative w-48 h-48 rounded-xl overflow-hidden border-2 border-slate-200">
              <Image src={upiQrImage} alt="UPI QR" fill className="object-cover" />
            </div>
          )}
          <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
          {uploading && <p className="text-sm text-slate-500">Uploading...</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            WhatsApp Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>WhatsApp Number (with country code)</Label>
            <Input
              placeholder="+919876543210"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
            />
            <p className="text-xs text-slate-500 mt-1">Users send screenshots to this number</p>
          </div>
          <div>
            <Label>UPI ID (optional)</Label>
            <Input
              placeholder="yourname@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full h-12 text-lg font-bold" variant="gradient">
        Save Settings
      </Button>
    </div>
  );
}