import { prisma } from "@/lib/prisma";
import { REVENUE_COLUMNS } from "@/lib/revenue-mapping";
import { NextResponse } from "next/server";
import * as XLSX from "xlsx";

function parseDate(value: any) {
  if (!value) return null;

  const text = String(value);
  const datePart = text.split(" ")[0];

  const [day, month, year] = datePart.split("-");

  if (!day || !month || !year) {
    return null;
  }

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;
    const periodId = formData.get("periodId") as string;

    if (!file) {
      return NextResponse.json(
        { error: "File tidak ditemukan" },
        { status: 400 }
      );
    }

    if (!periodId) {
      return NextResponse.json(
        { error: "Periode tidak ditemukan" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    const workbook = XLSX.read(bytes, {
      type: "array",
    });

    const sheetName = workbook.SheetNames[0];

    const worksheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(
      worksheet
    ) as any[];

    let taxpayersCreated = 0;
    let transactionsCreated = 0;
    let detailsCreated = 0;
    let skippedTransactions = 0;

    for (const row of data) {
      const kodeBilling =
        row["Kode Billing"]?.toString();

      if (!kodeBilling) {
        continue;
      }

      const existingBilling =
        await prisma.billingTransaction.findUnique({
          where: {
            kodeBilling,
          },
        });

      if (existingBilling) {
        skippedTransactions++;
        continue;
      }

      const taxpayerCode =
        row["ID Wajib Bayar"]?.toString();

      const taxpayerName =
        row["Nama Wajib Bayar"] || "";

      if (!taxpayerCode) {
        continue;
      }

      let taxpayer =
        await prisma.taxpayer.findUnique({
          where: {
            taxpayerCode,
          },
        });

      if (!taxpayer) {
        taxpayer =
          await prisma.taxpayer.create({
            data: {
              taxpayerCode,
              taxpayerName,
            },
          });

        taxpayersCreated++;
      }

      const billing =
        await prisma.billingTransaction.create({
          data: {
            periodId,
            taxpayerId: taxpayer.id,

            kodeBilling,

            status: row["Status"],

            tanggalBilling: parseDate(
              row["Tanggal Billing"]
            ),

            tanggalNtpn: parseDate(
              row["Tanggal NTPN"]
            ),

            nomorNtpn:
              row["Nomor NTPN"]?.toString(),

            nomorDokumen:
              row["Nomor Dokumen"]?.toString(),

            tanggalDokumen: parseDate(
              row["Tanggal Dokumen"]
            ),

            jenisDokumen:
              row["Jenis Dokumen"],
          },
        });

      transactionsCreated++;

      for (const [columnName, code] of Object.entries(
        REVENUE_COLUMNS
      )) {
        const value = Number(
          row[columnName] ?? 0
        );

        if (value <= 0) {
          continue;
        }

        const revenueType =
          await prisma.revenueType.findUnique({
            where: {
              code,
            },
          });

        if (!revenueType) {
          continue;
        }

        await prisma.billingDetail.create({
          data: {
            billingId: billing.id,
            revenueTypeId: revenueType.id,
            amount: value,
          },
        });

        detailsCreated++;
      }
    }

    await prisma.upload.create({
      data: {
        periodId,
        fileName: file.name,
        fileType: "BILLING",
        totalRows: data.length,
      },
    });

    return NextResponse.json({
      success: true,
      rows: data.length,
      taxpayersCreated,
      transactionsCreated,
      detailsCreated,
      skippedTransactions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Gagal import billing",
      },
      {
        status: 500,
      }
    );
  }
}