import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { envConfig } from "@/lib/env";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Verify Midtrans signature - CRITICAL SECURITY FIX
    const serverKey = envConfig.midtransServerKey;
    if (!serverKey) {
      console.error("Midtrans server key not configured");
      return NextResponse.json(
        { error: "Payment gateway not configured" },
        { status: 500 }
      );
    }

    // ALWAYS verify signature - even in development
    const signatureKey = body.signature_key;
    const expectedSignature = crypto
      .createHash("sha512")
      .update(`${body.order_id}${body.status_code}${body.gross_amount}${serverKey}`)
      .digest("hex");

    if (signatureKey !== expectedSignature) {
      console.error("[MIDTRANS] Invalid signature for order:", body.order_id);
      console.error("[MIDTRANS] Expected:", expectedSignature);
      console.error("[MIDTRANS] Received:", signatureKey);
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 403 }
      );
    }

    const orderId = body.order_id;
    const transactionStatus = body.transaction_status;
    const paymentType = body.payment_type;

    // Find transaction in database
    const transaction = await prisma.transactions.findUnique({
      where: { midtrans_order_id: orderId },
      include: {
        users: true,
      },
    });

    if (!transaction) {
      return NextResponse.json(
        { error: "Transaction not found" },
        { status: 404 }
      );
    }

    // Get package details
    const pkg = await prisma.packages.findUnique({
      where: { id: transaction.package_id },
    });

    if (!pkg) {
      return NextResponse.json(
        { error: "Package not found" },
        { status: 404 }
      );
    }

    // Determine new status
    let newStatus: "PENDING" | "SUCCESS" | "FAILED" | "EXPIRED" = "PENDING";
    let paidAt: Date | null = null;

    if (transactionStatus === "capture") {
      if (body.fraud_status === "accept") {
        newStatus = "SUCCESS";
        paidAt = new Date();
      }
    } else if (transactionStatus === "settlement") {
      newStatus = "SUCCESS";
      paidAt = new Date();
    } else if (transactionStatus === "pending") {
      newStatus = "PENDING";
    } else if (transactionStatus === "deny" || transactionStatus === "cancel") {
      newStatus = "FAILED";
    } else if (transactionStatus === "expire") {
      newStatus = "EXPIRED";
    }

    // Update transaction
    await prisma.transactions.update({
      where: { id: transaction.id },
      data: {
        status: newStatus,
        payment_type: paymentType,
        paid_at: paidAt,
      },
    });

    // If payment successful, activate subscription
    if (newStatus === "SUCCESS") {
      // Check if user has existing subscription
      const existingSubscription = await prisma.subscriptions.findUnique({
        where: { user_id: transaction.user_id },
      });

      const now = new Date();
      const endDate = new Date(now);
      endDate.setDate(endDate.getDate() + pkg.duration);

      if (existingSubscription) {
        // Update existing subscription
        await prisma.subscriptions.update({
          where: { user_id: transaction.user_id },
          data: {
            package_id: pkg.id,
            status: "ACTIVE",
            start_date: now,
            end_date: endDate,
            usage_count: 0,
          },
        });
      } else {
        // Create new subscription
        await prisma.subscriptions.create({
          data: {
            user_id: transaction.user_id,
            package_id: pkg.id,
            status: "ACTIVE",
            start_date: now,
            end_date: endDate,
            usage_count: 0,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Transaction notification processed",
    });
  } catch (error) {
    console.error("Error processing Midtrans notification:", error);
    return NextResponse.json(
      { error: "Failed to process notification" },
      { status: 500 }
    );
  }
}
