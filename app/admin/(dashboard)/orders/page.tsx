"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, CheckCircle, XCircle, Phone, Truck, Package } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data);
  };

  const handleVerifyPayment = async (id: string, action: "verify" | "reject") => {
    await fetch(`/api/admin/orders/${id}/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, rejectionReason }),
    });
    setRejectDialog(false);
    setRejectionReason("");
    fetchOrders();
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    await fetch(`/api/admin/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, trackingNumber }),
    });
    setSelectedOrder(null);
    setTrackingNumber("");
    fetchOrders();
  };

  const filteredOrders = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  const statusColors: Record<string, string> = {
    PENDING: "bg-amber-100 text-amber-800",
    PAYMENT_PENDING_VERIFICATION: "bg-orange-100 text-orange-800",
    PAYMENT_CONFIRMED: "bg-green-100 text-green-800",
    PROCESSING: "bg-blue-100 text-blue-800",
    SHIPPED: "bg-indigo-100 text-indigo-800",
    DELIVERED: "bg-emerald-100 text-emerald-800",
    CANCELLED: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-black">Order Management</h1>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="PAYMENT_PENDING_VERIFICATION">Payment Pending</SelectItem>
            <SelectItem value="PAYMENT_CONFIRMED">Payment Confirmed</SelectItem>
            <SelectItem value="PROCESSING">Processing</SelectItem>
            <SelectItem value="SHIPPED">Shipped</SelectItem>
            <SelectItem value="DELIVERED">Delivered</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {filteredOrders.map((order, idx) => (
          <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
            <Card className={order.status === "PAYMENT_PENDING_VERIFICATION" ? "border-orange-300" : ""}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-black">{order.orderNumber}</h3>
                      <Badge className={statusColors[order.status] || "bg-gray-100"}>
                        {order.status.replace(/_/g, " ")}
                      </Badge>
                      <Badge variant="outline">{order.paymentMethod}</Badge>
                    </div>
                    <p className="text-sm text-slate-500">
                      {order.user?.fullName} • {order.user?.mobile} • {order.city}, {order.state}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black">{formatPrice(Number(order.totalAmount))}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-3 mb-4">
                  {order.items.map((item: any) => (
                    <div key={item.id} className="flex justify-between text-sm py-1">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span className="font-medium">{formatPrice(Number(item.price) * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  {order.status === "PAYMENT_PENDING_VERIFICATION" && (
                    <>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleVerifyPayment(order.id, "verify")}>
                        <CheckCircle className="h-4 w-4 mr-1" /> Confirm Payment
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => { setSelectedOrder(order); setRejectDialog(true); }}>
                        <XCircle className="h-4 w-4 mr-1" /> Reject
                      </Button>
                      <a href={`https://wa.me/${order.user?.mobile?.replace(/\+/g, "")}`} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" /> WhatsApp
                        </Button>
                      </a>
                    </>
                  )}

                  {order.status === "PAYMENT_CONFIRMED" && (
                    <Button size="sm" onClick={() => setSelectedOrder(order)}>
                      <Package className="h-4 w-4 mr-1" /> Mark Processing
                    </Button>
                  )}

                  {order.status === "PROCESSING" && (
                    <Button size="sm" onClick={() => setSelectedOrder(order)}>
                      <Truck className="h-4 w-4 mr-1" /> Mark Shipped
                    </Button>
                  )}

                  {order.status === "SHIPPED" && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleUpdateStatus(order.id, "DELIVERED")}>
                      <CheckCircle className="h-4 w-4 mr-1" /> Mark Delivered
                    </Button>
                  )}

                  {order.trackingNumber && (
                    <Badge variant="secondary">Tracking: {order.trackingNumber}</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Reject Dialog */}
      <Dialog open={rejectDialog} onOpenChange={setRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Payment</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Reason for rejection..."
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => handleVerifyPayment(selectedOrder?.id, "reject")}>
              Reject Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Status Update Dialog */}
      <Dialog open={!!selectedOrder && !rejectDialog} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Order Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Tracking Number (optional)</Label>
              <Input
                placeholder="Enter tracking number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>Cancel</Button>
            {selectedOrder?.status === "PAYMENT_CONFIRMED" && (
              <Button onClick={() => handleUpdateStatus(selectedOrder.id, "PROCESSING")}>Mark Processing</Button>
            )}
            {selectedOrder?.status === "PROCESSING" && (
              <Button onClick={() => handleUpdateStatus(selectedOrder.id, "SHIPPED")}>Mark Shipped</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}