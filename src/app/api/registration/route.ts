import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, instagram } = body;

    // Validate input
    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: "Vorname, Nachname und E-Mail sind erforderlich." },
        { status: 400 }
      );
    }

    // Save to database
    const registration = await prisma.registration.create({
      data: {
        firstName,
        lastName,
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

// GET method removed - admin dashboard now fetches data directly via Server Component
