import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, email, instagram } = body;

    // Validate input
    if (!firstName || !email) {
      return NextResponse.json(
        { error: "Vorname und E-Mail sind erforderlich." },
        { status: 400 }
      );
    }

    // Save to database
    const registration = await prisma.registration.create({
      data: {
        firstName,
        email,
        instagram: instagram || null,
      },
    });

    return NextResponse.json(
      { message: "Erfolgreich registriert!", registration },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // The .code property can be accessed in a type-safe manner
      if (error.code === 'P2002') {
        return NextResponse.json(
          { error: "Diese E-Mail-Adresse ist bereits auf der Gästeliste." },
          { status: 409 }
        );
      }
    }
    
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Ein Fehler ist aufgetreten. Bitte versuche es später erneut." },
      { status: 500 }
    );
  }
}

// GET method will be used for the admin dashboard (protected later)
export async function GET() {
  try {
    const registrations = await prisma.registration.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ registrations });
  } catch (error) {
    console.error("Failed to fetch registrations:", error);
    return NextResponse.json(
      { error: "Konnte Registrierungen nicht laden." },
      { status: 500 }
    );
  }
}
