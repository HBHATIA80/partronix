"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Home, Upload, ImageIcon } from "lucide-react";

export default function AdminHomepagePage() {
  const [heroImages, setHeroImages] = useState<string[]>([]);
  const [promoText, setPromoText] = useState("");
  const [promoSubtext, setPromoSubtext] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchHomepage();
  }, []);

  const fetchHomepage = async () => {
    const res = await fetch("/api/admin/homepage");
    const data = await res.json();
    if (data) {
      setHeroImages(data.heroImages || []);
      setPromoText(data.promoText || "");
      setPromoSubtext(data.promoSubtext || "");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    const newImages = [...heroImages];
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      newImages.push(data.url);
    }
    setHeroImages(newImages);
    setUploading(false);
  };

  const handleSave = async () => {
    await fetch("/api/admin/homepage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ heroImages, heroProducts: [], promoText, promoSubtext, featuredCategories: [] }),
    });
    alert("Homepage updated!");
  };

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-4xl font-black flex items-center gap-3">
        <Home className="h-8 w-8" />
        Homepage Editor
      </h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Hero Banner Images
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            {heroImages.map((img, idx) => (
              <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border-2 border-slate-200">
                <Image src={img} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>
          <Input type="file" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Promotional Text</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Main Heading</Label>
            <Input value={promoText} onChange={(e) => setPromoText(e.target.value)} placeholder="Main promo text" />
          </div>
          <div>
            <Label>Subheading</Label>
            <Textarea value={promoSubtext} onChange={(e) => setPromoSubtext(e.target.value)} placeholder="Subtext below main heading" />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full h-12 text-lg font-bold" variant="gradient">
        Save Homepage
      </Button>
    </div>
  );
}