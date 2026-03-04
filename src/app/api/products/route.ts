import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const product = await prisma.product.create({
    data: {
      name: body.name,
      price: parseFloat(body.price),
      image: body.image,
    },
  });

  return NextResponse.json(product);
}