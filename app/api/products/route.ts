import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function makeSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/o‘/g, "o")
    .replace(/g‘/g, "g")
    .replace(/[’'`"]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data, error } = await supabase
    .from("products")
    .select("*, categories(id, name)")
    .eq("is_active", true)
    .order("id", { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, products: data });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = String(body.name || "").trim();
    const description = String(body.description || "").trim();
    const supplierPrice = Number(body.supplier_price || 0);
    const profit = Number(body.profit || 30000);
    const categoryId = body.category_id ? Number(body.category_id) : null;

    if (!name || !description || !supplierPrice) {
      return NextResponse.json(
        { success: false, error: "Majburiy maydonlar to‘liq emas" },
        { status: 400 }
      );
    }

    const price = supplierPrice + profit;
    const slugBase = makeSlug(name) || `product-${Date.now()}`;
    const slug = `${slugBase}-${Date.now()}`;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          name,
          slug,
          description,
          category_id: categoryId,
          supplier_price: supplierPrice,
          profit,
          price,
          old_price: body.old_price ? Number(body.old_price) : null,
          image_url: body.image_url || null,
          image_path: body.image_path || null,
          image_type: body.image_type || "shirt",
          sizes: Array.isArray(body.sizes) ? body.sizes : [],
          colors: Array.isArray(body.colors) ? body.colors : [],
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, product: data });
  } catch {
    return NextResponse.json(
      { success: false, error: "Server xatosi" },
      { status: 500 }
    );
  }
}