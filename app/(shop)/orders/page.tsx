"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ArrowRight, CheckCircle, Clock, Truck, Box } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  PENDING: { label: "Pending", color: "bg-amber-100 text-amber-800", icon: Clock },
  PAYMENT_PENDING_VERIFICATION: { label: "Payment Pending", color: "bg-orange-100 text-orange-800", icon: Clock },
  PAYMENT_CONFIRMED: { label: "Payment Confirmed", color: "bg-green-100 text-green-800", icon: CheckCircle },
  PROCESSING: { label: "Processing", color: "bg-blue-100 text-blue-800", icon: Box },
  SHIPPED: { label: "Shipped", color: "bg-indigo-100 text-indigo-800", icon: Truck },
  DELIVERED: { label: "Delivered", color: "bg-green-100 text-green-800", icon: CheckCircle },
  CANCELLED: { label: "Cancelled", color: "bg-red-100 text-red-800", icon: Clock },
};

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <Package className="h-16 w-16 mx-auto mb-4 text-slate-300" />
          <p className="text-lg font-medium text-slate-400">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-8">
      <div className="container mx-auto px-4">
        {searchParams.get("success") && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 text-green-800 rounded-xl font-medium flex items-center gap-2"
          >
            <CheckCircle className="h-5 w-5" />
            Order placed successfully!
          </motion.div>
        )}

        <h1 className="text-4xl font-black mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-24">
            <Package className="h-16 w-16 mx-auto mb-4 text-slate-300" />
            <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
            <p className="text-slate-500 mb-6">Start shopping to see your orders here</p>
            <Link href="/products">
              <Button variant="gradient">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4 max-w-4xl">
            {orders.map((order, idx) => {
              const config = statusConfig[order.status] || statusConfig.PENDING;
              const StatusIcon = config.icon;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-lg font-bold">{order.orderNumber}</h3>
                            <Badge className={config.color}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {config.label}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-500">
                            {new Date(order.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black">{formatPrice(Number(order.totalAmount))}</p>
                          <p className="text-sm text-slate-500">{order.items.length} items</p>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2 mb-4">
                        {order.items.slice(0, 3).map((item: any) => (
                          <div key={item.id} className="flex items-center gap-3 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="flex-1">{item.product.name}</span>
                            <span className="text-slate-500">x{item.quantity}</span>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <p className="text-sm text-slate-500 pl-5">+{order.items.length - 3} more items</p>
                        )}
                      </div>

                      {/* Tracking */}
                      {order.trackingNumber && (
                        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 mb-4">
                          <p className="text-sm font-medium">Tracking: {order.trackingNumber}</p>
                        </div>
                      )}

                      {/* Progress */}
                      <div className="flex items-center gap-2">
                        {["PENDING", "PAYMENT_CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"].map((s, i) => {
                          const statusIndex = ["PENDING", "PAYMENT_PENDING_VERIFICATION", "PAYMENT_CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"].indexOf(order.status);
                          const currentIndex = ["PENDING", "PAYMENT_PENDING_VERIFICATION", "PAYMENT_CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"].indexOf(s);
                          const isActive = currentIndex <= statusIndex;
                          const isCurrent = order.status === s || (order.status === "PAYMENT_PENDING_VERIFICATION" && s === "PENDING");

                          return (
                            <div key={s} className="flex items-center flex-1">
                              <div className={`w-3 h-3 rounded-full ${isActive ? "bg-blue-600" : "bg-slate-200"} ${isCurrent ? "ring-4 ring-blue-100" : ""}`} />
                              {i < 4 && (
                                <div className={`flex-1 h-0.5 ${isActive ? "bg-blue-600" : "bg-slate-200"}`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
