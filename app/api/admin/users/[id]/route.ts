import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || session.user.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Prevent admin from deleting themselves
    if (session.user.email) {
      const currentAdmin = await prisma.user.findUnique({
        where: { email: session.user.email }
      });

      if (currentAdmin?.id === id) {
        return NextResponse.json(
          { message: "Cannot delete your own account" },
          { status: 400 }
        );
      }
    }

    // Delete user
    await prisma.user.delete({
      where: { id }
    });

    // Log the action
    await prisma.adminLog.create({
      data: {
        adminEmail: session.user.email!,
        action: "DELETE_USER",
        description: `Deleted user with ID: ${id}`
      }
    });

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
