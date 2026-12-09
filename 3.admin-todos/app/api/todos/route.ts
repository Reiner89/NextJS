import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import {
  paginationSchema,
  createTodoSchema,
} from "@/lib/validations/todo.schema";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const result = paginationSchema.safeParse(Object.fromEntries(searchParams));

  if (!result.success) {
    return NextResponse.json(
      {
        message: "Parámetros inválidos",
        errors: result.error.issues,
      },
      { status: 400 },
    );
  }

  const { take, skip } = result.data;

  try {
    const todos = await prisma.todo.findMany({
      take,
      skip,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    });

    return NextResponse.json(todos);
  } catch (error) {
    console.error("Error consultando todos:", error);

    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "El cuerpo de la petición no es un JSON válido" },
      { status: 400 },
    );
  }

  const result = createTodoSchema.safeParse(body);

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
    const todo = await prisma.todo.create({
      data: result.data,
    });

    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    console.error("Error creando todo:", error);

    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 },
    );
  }
}
