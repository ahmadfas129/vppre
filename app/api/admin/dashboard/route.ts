import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch all users
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    // Fetch stats
    const totalUsers = await prisma.user.count();
    const totalSubscriptions = await prisma.subscription.count({
      where: { status: "active" }
    });
    const totalAssets = await prisma.energyAsset.count({
      where: { status: "active" }
    });

    // Calculate total revenue (simplified)
    const subscriptions = await prisma.subscription.findMany({
      where: { status: "active" }
    });

    const planPrices: { [key: string]: number } = {
      starter: 19,
      professional: 49,
      enterprise: 99
    };

    const totalRevenue = subscriptions.reduce((sum: number, sub: any) => {
      return sum + (planPrices[sub.plan] || 0);
    }, 0);

    return NextResponse.json({
      users,
      stats: {
        totalUsers,
        totalSubscriptions,
        totalRevenue,
        activeAssets: totalAssets
      }
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
