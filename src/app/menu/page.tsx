import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MenuExperience } from "@/components/MenuExperience";
import { getPublicMenu, MenuUnavailableError } from "@/lib/gebeta-api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore the live Sheger Gebeta menu: Ethiopian stews, tibs, injera, drinks and more with current prices in ETB.",
};

type MenuPageProps = {
  searchParams: Promise<{ table?: string | string[] }>;
};

function tableKeyFrom(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === "string" ? raw.trim().slice(0, 80) : "";
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const tableKey = tableKeyFrom(params.table);

  let menu = null;
  let unavailable = false;
  try {
    menu = await getPublicMenu(tableKey);
  } catch (error) {
    if (!(error instanceof MenuUnavailableError)) throw error;
    unavailable = true;
  }
  if (unavailable || !menu) return <MenuUnavailable />;
  return <MenuExperience menu={menu} />;
}

function MenuUnavailable() {
  return (
    <main className="menuStatePage">
      <div className="menuStateCard">
        <Image src="/brand/sheger-mark-ink.png" alt="" width={76} height={76} />
        <p className="eyebrow">Sheger Gebeta</p>
        <h1>The menu is taking a short pause.</h1>
        <p>
          We could not reach the restaurant menu right now. Please reload in a moment — if you are
          at a table, a team member will be happy to help.
        </p>
        <div className="menuStateActions">
          <a href="" className="btn btnDark">
            Reload the menu
          </a>
          <Link href="/" className="btn btnGhost">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
