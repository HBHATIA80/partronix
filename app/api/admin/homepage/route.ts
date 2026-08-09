import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const homepage = await prisma.homepage.findFirst();
    return NextResponse.json(homepage);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch homepage" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { heroImages, heroProducts, promoText, promoSubtext, featuredCategories } = await req.json();

    const homepage = await prisma.homepage.upsert({
      where: { id: "1" },
      update: { heroImages, heroProducts, promoText, promoSubtext, featuredCategories },
      create: { id: "1", heroImages, heroProducts, promoText, promoSubtext, featuredCategories },
    });

    return NextResponse.json(homepage);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update homepage" }, { status: 500 });
  }
}
