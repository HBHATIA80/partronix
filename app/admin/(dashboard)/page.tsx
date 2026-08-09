"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  CreditCard,
  TrendingUp,
  DollarSign,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

interface DashboardData {
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  pendingApprovals: number;
  pendingPayments: number;
  totalProducts: number;
  recentOrders: any[];
  salesData: { date: string; amount: number }[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    const res = await fetch("/api/admin/dashboard");
    const dashboardData = await res.json();
    setData(dashboardData);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-pulse text-center">
          <LayoutDashboard className="h-16 w-16 mx-auto mb-4 text-slate-600" />
          <p className="text-lg text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    {
      title: "Total Revenue",
      value: formatPrice(data.totalRevenue),
      icon: DollarSign,
      change: "+12%",
      changeUp: true,
      color: "from-emerald-500 to-teal-600",
      link: "/admin/orders",
    },
    {
      title: "Total Orders",
      value: data.totalOrders.toString(),
      icon: ShoppingCart,
      change: "+8%",
      changeUp: true,
      color: "from-blue-500 to-indigo-600",
      link: "/admin/orders",
    },
    {
      title: "Total Users",
      value: data.totalUsers.toString(),
      icon: Users,
      change: "+15%",
      changeUp: true,
      color: "from-violet-500 to-purple-600",
      link: "/admin/users",
    },
    {
      title: "Products",
      value: data.totalProducts.toString(),
      icon: Package,
      change: "+5%",
      changeUp: true,
      color: "from-amber-500 to-orange-600",
      link: "/admin/products",
    },
  ];

  const alerts = [
    {
      count: data.pendingApprovals,
      label: "Pending Wholesale Approvals",
      icon: AlertCircle,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      link: "/admin/users",
    },
    {
      count: data.pendingPayments,
      label: "Payments Pending Verification",
      icon: CreditCard,
      color: "text-red-500",
      bg: "bg-red-500/10",
      link: "/admin/orders",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, here&apos;s what&apos;s happening today</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/orders">
            <Button variant="outline" className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Orders
            </Button>
          </Link>
          <Link href="/admin/users">
            <Button className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerts */}
      {alerts.some((a) => a.count > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts
            .filter((a) => a.count > 0)
            .map((alert) => (
              <motion.div
                key={alert.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Link href={alert.link}>
                  <Card className={`border-0 ${alert.bg} hover:shadow-lg transition-shadow cursor-pointer`}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <alert.icon className={`h-8 w-8 ${alert.color}`} />
                      <div className="flex-1">
                        <p className={`text-2xl font-black ${alert.color}`}>{alert.count}</p>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{alert.label}</p>
                      </div>
                      <ArrowUpRight className={`h-5 w-5 ${alert.color}`} />
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link href={stat.link}>
              <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-bold ${stat.changeUp ? "text-green-600" : "text-red-600"}`}>
                      {stat.changeUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
                  <p className="text-3xl font-black mt-1 group-hover:text-blue-600 transition-colors">
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Revenue Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.salesData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "none",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Order Completion Rate</span>
                <span className="font-bold">78%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[78%] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Wholesale Users</span>
                <span className="font-bold">42%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[42%] bg-gradient-to-r from-amber-500 to-orange-600 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">UPI Payments</span>
                <span className="font-bold">65%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-gradient-to-r from-green-500 to-emerald-600 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Stock Availability</span>
                <span className="font-bold">92%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-gradient-to-r from-violet-500 to-purple-600 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            Recent Orders
          </CardTitle>
          <Link href="/admin/orders">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.recentOrders.slice(0, 10).map((order: any) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono font-bold">{order.orderNumber}</TableCell>
                  <TableCell>{order.user?.fullName || "Unknown"}</TableCell>
                  <TableCell className="font-bold">{formatPrice(Number(order.totalAmount))}</TableCell>
                  <TableCell>
                    <Badge variant={
                      order.status === "DELIVERED" ? "success" :
                      order.status === "PAYMENT_PENDING_VERIFICATION" ? "warning" :
                      order.status === "PAYMENT_CONFIRMED" ? "success" :
                      "default"
                    }>
                      {order.status.replace(/_/g, " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
