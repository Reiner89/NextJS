import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { Prisma } from "@/app/generated/prisma/client";
import { todoIdSchema, updateTodoSchema } from "@/lib/validations/todo.schema";

interface Segments {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(_request: Request, { params }: Segments) {
  try {
    const { id } = await params;

    const result = todoIdSchema.safeParse(id);

    if (!result.success) {
      return NextResponse.json(
        { message: "El ID no tiene un formato válido" },
        { status: 400 },
      );
    }

    const todo = await prisma.todo.findUnique({
      where: { id: result.data },
    });

    if (!todo) {
      return NextResponse.json(
        { message: "Todo no encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json(todo);
  } catch (error) {
    console.error("Error consultando todo:", error);

    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request, { params }: Segments) {
  const { id } = await params;

  const idResult = todoIdSchema.safeParse(id);

  if (!idResult.success) {
    return NextResponse.json(
      { message: "El ID no tiene un formato válido" },
      { status: 400 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "El cuerpo de la petición no es un JSON válido" },
      { status: 400 },
    );
  }

  const result = updateTodoSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        message: "Datos inválidos",
        errors: result.error.issues,
      },
      { status: 400 },
    );
  }

  try {
    const todo = await prisma.todo.update({
      where: { id: idResult.data },
      data: result.data,
    });

    return NextResponse.json(todo);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { message: "Todo no encontrado" },
        { status: 404 },
      );
    }

    console.error("Error actualizando todo:", error);

    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 },
    );
  }
}
