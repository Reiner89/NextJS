import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  await prisma.todo.deleteMany({});

  await prisma.todo.createMany({
    data: [
      {
        description: "Piedra de la Realidad",
        complete: true,
      },
      {
        description: "Piedra del Poder",
      },
      {
        description: "Piedra del Alma",
      },
      {
        description: "Piedra de la Mente",
      },
      {
        description: "Piedra del Espacio",
      },
      {
        description: "Piedra del Tiempo",
        complete: true,
      },
    ],
  });

  return NextResponse.json({ message: "Base de datos sembrada!" });
}
