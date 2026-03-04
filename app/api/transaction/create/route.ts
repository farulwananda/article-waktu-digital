import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { envConfig } from "@/lib/env";
import midtransClient from "midtrans-client";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { packageId } = body;

    if (!packageId) {
      return NextResponse.json(
        { error: "Package ID is required" },
        { status: 400 }
      );
    }

    // Get package details
    const pkg = await prisma.packages.findUnique({
      where: { id: packageId },
    });

    if (!pkg || !pkg.is_active) {
      return NextResponse.json(
        { error: "Package not found or inactive" },
        { status: 404 }
      );
    }

    if (pkg.price === 0) {
      return NextResponse.json(
        { error: "Cannot create transaction for free package" },
        { status: 400 }
      );
    }

    const userId = session.user.id;

    // Validate Midtrans configuration
    if (!envConfig.midtransServerKey || !envConfig.midtransClientKey) {
      console.error("Midtrans credentials not configured");
      return NextResponse.json(
        { error: "Payment gateway not configured" },
        { status: 500 }
      );
    }

    // Create Midtrans Snap instance
    const snap = new midtransClient.Snap({
      isProduction: envConfig.isMidtransProduction,
      serverKey: envConfig.midtransServerKey,
      clientKey: envConfig.midtransClientKey,
    });

    // Create transaction in database
    const orderId = `ORDER-${Date.now()}-${userId.slice(-6)}`;

    const transaction = await prisma.transactions.create({
      data: {
        user_id: userId,
        package_id: packageId,
        amount: pkg.price,
        status: "PENDING",
        midtrans_order_id: orderId,
      },
    });

    // Create Midtrans transaction parameter
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: pkg.price,
      },
      customer_details: {
        email: session.user.email || undefined,
        first_name: session.user.name || "Customer",
      },
      callbacks: {
        finish: `${envConfig.authUrl}/dashboard/billing`,
      },
    };

    // Get Snap redirect URL
    const snapResponse = await snap.createTransaction(parameter);

    // Update transaction with snap URL
    await prisma.transactions.update({
      where: { id: transaction.id },
      data: {
        midtrans_snap_url: snapResponse.redirect_url,
      },
    });

    return NextResponse.json({
      success: true,
      snapUrl: snapResponse.redirect_url,
      orderId: transaction.id,
    });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}
