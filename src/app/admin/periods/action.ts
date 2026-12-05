"use server";

import { prisma } from "@/lib/prisma";

export async function getPeriods() {
  return prisma.period.findMany({
    orderBy: [
      { year: "desc" },
      { month: "desc" },
    ],
  });
}