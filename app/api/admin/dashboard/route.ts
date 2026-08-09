import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const [
      totalOrders,
      totalRevenue,
      totalUsers,
      pendingApprovals,
      pendingPayments,
      totalProducts,
      recentOrders,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.aggregate({ _sum: { totalAmount: true } }),
      prisma.user.count(),
      prisma.user.count({ where: { status: "PENDING", userType: "WHOLESALE" } }),
      prisma.order.count({ where: { paymentStatus: "PENDING", status: "PAYMENT_PENDING_VERIFICATION" } }),
      prisma.product.count(),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { user: true, items: true },
      }),
    ]);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const salesData = await prisma.order.groupBy({
      by: ["createdAt"],
      where: { createdAt: { gte: thirtyDaysAgo } },
      _sum: { totalAmount: true },
    });

    const formattedSales = salesData.map((d) => ({
      date: d.createdAt.toISOString().split("T")[0],
      amount: Number(d._sum.totalAmount) || 0,
    }));

    return NextResponse.json({
      totalOrders,
      totalRevenue: Number(totalRevenue._sum.totalAmount) || 0,
      totalUsers,
      pendingApprovals,
      pendingPayments,
      totalProducts,
      recentOrders,
      salesData: formattedSales,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 });
  }
}
