import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { action, rejectionReason } = await req.json();

    const updateData = action === "verify"
      ? {
          paymentStatus: "VERIFIED",
          status: "PAYMENT_CONFIRMED",
          paymentVerifiedBy: session.user.id,
          paymentVerifiedAt: new Date(),
        }
      : {
          paymentStatus: "REJECTED",
          status: "PENDING",
          rejectionReason,
        };

    const order = await prisma.order.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 });
  }
}
