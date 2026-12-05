import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.period.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Gagal menghapus periode",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const body = await request.json();

    const period = await prisma.period.update({
      where: {
        id,
      },
      data: {
        name: body.name,
        year: body.year,
        month: body.month,
      },
    });

    return NextResponse.json(period);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Gagal update periode",
      },
      {
        status: 500,
      }
    );
  }
}