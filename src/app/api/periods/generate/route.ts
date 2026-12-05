import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const year = Number(body.year);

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

  let created = 0;

  for (let month = 1; month <= 12; month++) {
    const id =
      `${year}-${String(month).padStart(2, "0")}`;

    const exists =
      await prisma.period.findUnique({
        where: { id },
      });

    if (exists) continue;

    await prisma.period.create({
      data: {
        id,
        year,
        month,
        name:
          `${monthNames[month - 1]} ${year}`,
      },
    });

    created++;
  }

  return NextResponse.json({
    success: true,
    created,
  });
}