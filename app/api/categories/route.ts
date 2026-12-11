import { NextRequest, NextResponse } from "next/server";
import { getCategories } from "@/services/catalog";
import { categorySchema } from "@/lib/validations";

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: "Category created",
        category: { id: `cat-${Date.now()}`, ...parsed.data },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
