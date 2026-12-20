export type TableStatus = "none" | "ok" | "unknown" | "inactive";

export type PublicCategory = {
  id: number;
  name: string;
  position: number;
};

export type PublicProduct = {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  unit: "piece" | "kg";
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
};

export type PublicMenu = {
  schemaVersion: 1;
  restaurant: {
    name: string;
    currency: "ETB";
  };
  categories: PublicCategory[];
  products: PublicProduct[];
  table: { label: string } | null;
  tableStatus: TableStatus;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, max = 500): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function integer(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) ? value : null;
}

/** Validate the Elixir public response instead of trusting its shape. */
export function parsePublicMenu(value: unknown): PublicMenu {
  if (!isRecord(value)) throw new Error("Invalid menu response");
  const restaurant = isRecord(value.restaurant) ? value.restaurant : {};
  const categories: PublicCategory[] = [];
  for (const row of Array.isArray(value.categories) ? value.categories : []) {
    if (!isRecord(row)) continue;
    const id = integer(row.id);
    const name = text(row.name, 80).trim();
    if (id === null || !name) continue;
    categories.push({ id, name, position: integer(row.position) ?? 0 });
  }
  const categoryIds = new Set(categories.map((category) => category.id));
  const products: PublicProduct[] = [];
  for (const row of Array.isArray(value.products) ? value.products : []) {
    if (!isRecord(row)) continue;
    const id = integer(row.id);
    const categoryId = integer(row.categoryId);
    const name = text(row.name, 120).trim();
    const price = integer(row.price);
    if (id === null || categoryId === null || !categoryIds.has(categoryId) || !name) continue;
    if (price === null || price < 0) continue;
    const image =
      typeof row.image === "string" && /^[0-9a-f]{64}$/.test(row.image) ? row.image : null;
    const width = integer(row.imageWidth);
    const height = integer(row.imageHeight);
    products.push({
      id,
      categoryId,
      name,
      description: text(row.description, 400).trim(),
      price,
      unit: row.unit === "kg" ? "kg" : "piece",
      image,
      imageWidth: image && width && width > 0 && width <= 4000 ? width : null,
      imageHeight: image && height && height > 0 && height <= 4000 ? height : null,
    });
  }
  const status = ["none", "ok", "unknown", "inactive"].includes(String(value.tableStatus))
    ? (value.tableStatus as TableStatus)
    : "none";
  const table =
    status === "ok" && isRecord(value.table) && text(value.table.label, 60).trim()
      ? { label: text(value.table.label, 60).trim() }
      : null;
  return {
    schemaVersion: 1,
    restaurant: {
      name: text(restaurant.name, 120).trim() || "Sheger Gebeta",
      currency: "ETB",
    },
    categories,
    products,
    table,
    tableStatus: status,
  };
}
