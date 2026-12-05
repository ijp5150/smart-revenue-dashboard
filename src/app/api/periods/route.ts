import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const periods = await prisma.period.findMany({
    orderBy: [
      { year: "desc" },
      { month: "desc" },
    ],
  });

  return NextResponse.json(periods);
}

export async function POST(req: Request) {
  const body = await req.json();

  const year = Number(body.year);
  const month = Number(body.month);

  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const period = await prisma.period.create({
    data: {
      id: `${year}-${String(month).padStart(2, "0")}`,
      year,
      month,
      name: `${monthNames[month - 1]} ${year}`,
    },
  });

  return NextResponse.json(period);
}