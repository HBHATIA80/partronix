"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Smartphone, Eye, EyeOff, ArrowRight, Store, User } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    password: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    userType: "RETAIL",
    shopName: "",
    gstNumber: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        setLoading(false);
        return;
      }

      router.push("/login?registered=true");
    } catch (err) {
      setError("Something went wrong");
      setLoading(false);
    }
  };

  const isStep1Valid = formData.fullName && formData.mobile && formData.email && formData.password;
  const isStep2Valid = formData.address && formData.city && formData.state && formData.pincode;

  return (
    <div className="w-full max-w-lg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-0 shadow-2xl shadow-blue-500/10">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl font-black">Create Account</CardTitle>
              <CardDescription className="text-base mt-2">
                Join SpareHub as a Retail or Wholesale customer
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm font-medium">
                {error}
              </div>
            )}

            {/* Step Indicator */}
            <div className="flex items-center gap-2 mb-4">
              <div className={`flex-1 h-2 rounded-full transition-colors ${step >= 1 ? "bg-blue-600" : "bg-slate-200"}`} />
              <div className={`flex-1 h-2 rounded-full transition-colors ${step >= 2 ? "bg-blue-600" : "bg-slate-200"}`} />
              <div className={`flex-1 h-2 rounded-full transition-colors ${step >= 3 ? "bg-blue-600" : "bg-slate-200"}`} />
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Account Type</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleChange("userType", "RETAIL")}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          formData.userType === "RETAIL"
                            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <User className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                        <p className="font-bold text-sm">Retail Customer</p>
                        <p className="text-xs text-slate-500">Individual buyers</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange("userType", "WHOLESALE")}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          formData.userType === "WHOLESALE"
                            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <Store className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                        <p className="font-bold text-sm">Wholesale</p>
                        <p className="text-xs text-slate-500">Repair shops & dealers</p>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Full Name</Label>
                    <Input
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Mobile Number</Label>
                    <Input
                      type="tel"
                      placeholder="Enter mobile number"
                      value={formData.mobile}
                      onChange={(e) => handleChange("mobile", e.target.value)}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Password</Label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        required
                        className="h-12 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="w-full h-12 text-lg font-bold"
                    variant="gradient"
                    disabled={!isStep1Valid}
                    onClick={() => setStep(2)}
                  >
                    Next Step
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Address</Label>
                    <Input
                      placeholder="Street address"
                      value={formData.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">City</Label>
                      <Input
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">State</Label>
                      <Input
                        placeholder="State"
                        value={formData.state}
                        onChange={(e) => handleChange("state", e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Pincode</Label>
                      <Input
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={(e) => handleChange("pincode", e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Country</Label>
                      <Input
                        value={formData.country}
                        onChange={(e) => handleChange("country", e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  {formData.userType === "WHOLESALE" && (
                    <>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">Shop Name</Label>
                        <Input
                          placeholder="Your shop/business name"
                          value={formData.shopName}
                          onChange={(e) => handleChange("shopName", e.target.value)}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">GST Number (Optional)</Label>
                        <Input
                          placeholder="GST Number"
                          value={formData.gstNumber}
                          onChange={(e) => handleChange("gstNumber", e.target.value)}
                          className="h-12"
                        />
                      </div>
                    </>
                  )}

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 h-12"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 h-12 text-lg font-bold"
                      variant="gradient"
                      disabled={!isStep2Valid || loading}
                    >
                      {loading ? "Creating..." : "Create Account"}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>

            <Separator />

            <p className="text-sm text-center text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-blue-600 hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
