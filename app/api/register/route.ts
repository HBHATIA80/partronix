import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2),
  mobile: z.string().regex(/^\d{10}$/),
  email: z.string().email(),
  password: z.string().min(8),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default("India"),
  pincode: z.string().optional(),
  userType: z.enum(["RETAIL", "WHOLESALE"]).default("RETAIL"),
  shopName: z.string().optional(),
  gstNumber: z.string().optional(),
}).refine((d) => d.userType !== "WHOLESALE" || (d.shopName && d.gstNumber), {
  message: "Shop name and GST required for wholesale",
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, mobile, email, password, address, city, state, country, pincode, userType, shopName, gstNumber } = parsed.data;

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        fullName,
        mobile,
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        address,
        city,
        state,
        country,
        pincode,
        userType,
        shopName: userType === "WHOLESALE" ? shopName : null,
        gstNumber: userType === "WHOLESALE" ? gstNumber : null,
        status: userType === "WHOLESALE" ? "PENDING" : "APPROVED",
      },
    });

    return NextResponse.json({
      id: user.id,
      fullName: user.fullName,
      mobile: user.mobile,
      email: user.email,
      userType: user.userType,
      status: user.status,
    });
  } catch (error: any) {
    console.error("Register error:", error);
    
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "User with this mobile or email already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}