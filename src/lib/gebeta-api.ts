import "server-only";

import { parsePublicMenu, type PublicMenu } from "./menu-schema";

export class MenuUnavailableError extends Error {
  constructor(message = "The menu is temporarily unavailable.") {
    super(message);
    this.name = "MenuUnavailableError";
  }
}

export function gebetaApiBase(): string {
  return (process.env.GEBETA_API_URL || "https://shgergebeta.duckdns.org").replace(/\/+$/, "");
}

/** Read the live menu from Elixir. Never cached: price and product edits show immediately. */
export async function getPublicMenu(tableKey = ""): Promise<PublicMenu> {
  const url = new URL(gebetaApiBase() + "/public/menu");
  const key = String(tableKey || "").trim().slice(0, 80);
  if (key) url.searchParams.set("table", key);
  let response: Response;
  try {
    response = await fetch(url, {
      cache: "no-store",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(7000),
    });
  } catch {
    throw new MenuUnavailableError();
  }
  if (!response.ok) throw new MenuUnavailableError();
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new MenuUnavailableError();
  }
  try {
    return parsePublicMenu(body);
  } catch {
    throw new MenuUnavailableError();
  }
}

export function mediaPath(hash: string): string {
  return `/api/media/${hash}`;
}
