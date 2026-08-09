"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, QrCode, CheckCircle, Copy, ArrowLeft, MessageCircle, Clock } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function PaymentPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour countdown

  useEffect(() => {
    fetchOrder();
    fetchSettings();
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  const fetchOrder = async () => {
    const res = await fetch(`/api/orders?id=${orderId}`);
    const data = await res.json();
    setOrder(data);
  };

  const fetchSettings = async () => {
    const res = await fetch("/api/admin/payment-settings");
    const data = await res.json();
    setSettings(data);
  };

  const copyOrderId = () => {
    if (order?.orderNumber) {
      navigator.clipboard.writeText(order.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!order || !settings) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <Clock className="h-16 w-16 mx-auto mb-4 text-slate-300" />
          <p className="text-lg font-medium text-slate-400">Loading payment details...</p>
        </div>
      </div>
    );
  }

  const whatsappLink = settings?.whatsappNumber
    ? `https://wa.me/${settings.whatsappNumber.replace(/\+/g, "").replace(/\s/g, "")}?text=Hi, I have placed order ${order.orderNumber}. Payment screenshot attached.`
    : "#";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <Link href="/orders">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-black">Complete Payment</h1>
        </div>

        {/* Order Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-6 border-2 border-blue-100 dark:border-blue-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Order Number</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black">{order.orderNumber}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={copyOrderId}>
                      {copied ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Badge variant="warning" className="text-sm">
                  <Clock className="h-3 w-3 mr-1" />
                  Pending Verification
                </Badge>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 text-white">
                <p className="text-sm text-blue-100 mb-1">Amount to Pay</p>
                <p className="text-4xl font-black">{formatPrice(Number(order.totalAmount))}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* QR Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-blue-600" />
                Scan & Pay via UPI
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {settings.upiQrImage ? (
                <div className="flex flex-col items-center">
                  <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-dashed border-slate-300">
                    <Image
                      src={settings.upiQrImage}
                      alt="UPI QR Code"
                      width={280}
                      height={280}
                      className="rounded-xl"
                    />
                  </div>
                  {settings.upiId && (
                    <p className="mt-4 text-sm text-slate-600">
                      UPI ID: <span className="font-mono font-bold">{settings.upiId}</span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <QrCode className="h-16 w-16 mx-auto mb-3" />
                  <p>QR Code not configured yet</p>
                </div>
              )}

              {/* Steps */}
              <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 space-y-4">
                <h3 className="font-bold text-lg">Follow these steps:</h3>
                <ol className="space-y-4">
                  {[
                    "Open any UPI app (GPay, PhonePe, Paytm, etc.)",
                    "Scan the QR code above",
                    `Pay exactly ${formatPrice(Number(order.totalAmount))}`,
                    "Take a screenshot of payment success",
                    `Send screenshot to WhatsApp with Order ID: ${order.orderNumber}`,
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-sm text-slate-700 dark:text-slate-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* WhatsApp Button */}
              {settings.whatsappNumber && (
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Send Screenshot on WhatsApp
                  </Button>
                </a>
              )}

              <div className="text-center">
                <p className="text-xs text-slate-500">
                  After sending the screenshot, admin will verify and update your order status.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Status Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                {["Order Placed", "Payment Verified", "Processing", "Shipped", "Delivered"].map((step, idx) => {
                  const isActive = idx <= getStatusIndex(order.status);
                  return (
                    <div key={step} className="flex flex-col items-center space-y-2 flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        isActive ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"
                      }`}>
                        {isActive ? <CheckCircle className="h-4 w-4" /> : idx + 1}
                      </div>
                      <span className={`text-[10px] text-center font-medium ${isActive ? "text-blue-700" : "text-slate-400"}`}>
                        {step}
                      </span>
                      {idx < 4 && (
                        <div className={`hidden sm:block absolute w-full h-0.5 top-4 left-1/2 ${isActive ? "bg-blue-600" : "bg-slate-200"}`} style={{ width: "calc(100% - 2rem)", marginLeft: "1rem" }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function getStatusIndex(status: string): number {
  const map: Record<string, number> = {
    "PENDING": 0,
    "PAYMENT_PENDING_VERIFICATION": 0,
    "PAYMENT_CONFIRMED": 1,
    "PROCESSING": 2,
    "SHIPPED": 3,
    "DELIVERED": 4,
  };
  return map[status] ?? 0;
}
