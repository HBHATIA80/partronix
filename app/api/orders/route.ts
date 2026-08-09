import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generateOrderNumber } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const order = await prisma.order.findUnique({
        where: { id },
        include: {
          items: { include: { product: true } },
          user: true,
        },
      });
      return NextResponse.json(order);
    }

    const orders = await prisma.order.findMany({
      where: session.user.role === "ADMIN" ? {} : { userId: session.user.id },
      include: {
        items: { include: { product: true } },
        user: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { items, paymentMethod, address } = await req.json();

    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    const orderNumber = generateOrderNumber();

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) continue;

      const price = user?.userType === "WHOLESALE" && user?.status === "APPROVED"
        ? product.wholesalePrice
        : product.retailPrice;

      totalAmount += Number(price) * item.quantity;
      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price,
      });
    }

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        totalAmount,
        paymentMethod,
        status: paymentMethod === "UPI" ? "PAYMENT_PENDING_VERIFICATION" : "PENDING",
        paymentStatus: "PENDING",
        address: address.street,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        items: { create: orderItems },
      },
      include: { items: { include: { product: true } }, user: true },
    });

    await prisma.cartItem.deleteMany({ where: { userId: session.user.id } });

    return NextResponse.json(order);
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
