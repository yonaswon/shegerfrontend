"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import type { PublicMenu, PublicProduct } from "@/lib/menu-schema";
import { formatEtb } from "@/lib/format";
import { accentFor, DishImage } from "./DishImage";

type ActiveFilter = "all" | number;

function normalize(value: string): string {
  return value
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function MenuExperience({ menu }: { menu: PublicMenu }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ActiveFilter>("all");
  const deferredQuery = useDeferredValue(query);

  const categoryById = useMemo(
    () => new Map(menu.categories.map((category) => [category.id, category])),
    [menu.categories],
  );
  const usedCategories = useMemo(
    () => menu.categories.filter((category) => menu.products.some((p) => p.categoryId === category.id)),
    [menu.categories, menu.products],
  );
  const accents = useMemo(() => {
    const map = new Map<number, ReturnType<typeof accentFor>>();
    usedCategories.forEach((category, index) => map.set(category.id, accentFor(index)));
    return map;
  }, [usedCategories]);

  const term = normalize(deferredQuery);
  const matching = useMemo(() => {
    return menu.products.filter((product) => {
      if (active !== "all" && product.categoryId !== active) return false;
      if (!term) return true;
      const category = categoryById.get(product.categoryId)?.name ?? "";
      return normalize(`${product.name} ${product.description} ${category}`).includes(term);
    });
  }, [active, categoryById, menu.products, term]);

  const groups = usedCategories
    .map((category) => ({
      category,
      items: matching.filter((product) => product.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);

  const searching = term.length > 0;
  const shown = matching.length;

  function clearFilters() {
    setQuery("");
    setActive("all");
  }

  return (
    <main className="menuPage">
      <header className="menuTop">
        <div className="wrap menuTopInner">
          <Link href="/" className="brand brandOnDark" aria-label="Sheger Gebeta home">
            <Image src="/brand/sheger-mark.png" alt="" width={44} height={44} priority />
            <span>
              <strong>Sheger Gebeta</strong>
              <small>Ethiopian kitchen</small>
            </span>
          </Link>
          <Link href="/" className="menuHomeLink">
            <span aria-hidden="true">←</span> Home
          </Link>
        </div>
      </header>

      <section className="menuHero">
        <div className="wrap menuHeroInner">
          <div>
            <p className="eyebrow">From our kitchen</p>
            <h1>Our Menu</h1>
            <p className="menuHeroCopy">
              Slow-spiced stews, fire-kissed tibs and injera for the middle of the table.
              Prices are in Ethiopian Birr.
            </p>
          </div>
          {menu.tableStatus === "ok" && menu.table ? (
            <div className="tableBadge" aria-label={`Menu for ${menu.table.label}`}>
              <span className="tableBadgePin" aria-hidden="true" />
              <span>
                <small>You are viewing</small>
                <strong>{menu.table.label}</strong>
              </span>
            </div>
          ) : null}
        </div>
      </section>

      {menu.tableStatus === "unknown" || menu.tableStatus === "inactive" ? (
        <div className="wrap tableNoticeWrap">
          <div className="tableNotice" role="status">
            <span aria-hidden="true">i</span>
            <p>
              <strong>This table code is no longer active.</strong> The full menu is still below.
              Ask a team member for the current table QR code.
            </p>
          </div>
        </div>
      ) : null}

      <div className="wrap menuWrap">
        {menu.products.length === 0 ? (
          <div className="menuEmpty">
            <Image src="/brand/sheger-mark-ink.png" alt="" width={76} height={76} />
            <h2>The menu is being prepared.</h2>
            <p>Please check again in a moment, or ask a team member what is cooking today.</p>
            <Link href="/" className="btn btnDark">
              Back to home
            </Link>
          </div>
        ) : (
          <>
            <div className="menuTools">
              <label className="menuSearch">
                <span className="srOnly">Search the menu</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4.5 4.5" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search dishes, stews, drinks…"
                  autoComplete="off"
                  enterKeyHint="search"
                />
                {query ? (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                    Clear
                  </button>
                ) : null}
              </label>
              <p className="menuCount" aria-live="polite">
                {shown} {shown === 1 ? "dish" : "dishes"}
                {searching ? ` for “${query.trim()}”` : ""}
              </p>
            </div>

            <nav className="menuChips" aria-label="Menu categories">
              <button
                type="button"
                className={active === "all" ? "menuChip active" : "menuChip"}
                aria-pressed={active === "all"}
                onClick={() => setActive("all")}
              >
                All
              </button>
              {usedCategories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={active === category.id ? "menuChip active" : "menuChip"}
                  aria-pressed={active === category.id}
                  onClick={() => setActive(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </nav>

            {groups.length === 0 ? (
              <div className="menuEmpty menuEmptySearch">
                <h2>No dishes match that search.</h2>
                <p>Try a shorter word, or browse the full menu again.</p>
                <button type="button" className="btn btnDark" onClick={clearFilters}>
                  Show the full menu
                </button>
              </div>
            ) : (
              <div className="menuGroups">
                {groups.map(({ category, items }) => (
                  <section
                    className="menuGroup"
                    key={category.id}
                    aria-labelledby={`menu-category-${category.id}`}
                  >
                    <div className="menuGroupHead">
                      <h2 id={`menu-category-${category.id}`}>{category.name}</h2>
                      <span className="menuGroupRule" aria-hidden="true" />
                      <small>{items.length}</small>
                    </div>
                    <div className="menuGrid">
                      {items.map((product) => (
                        <MenuCard
                          key={product.id}
                          product={product}
                          accent={accents.get(category.id) ?? "clay"}
                          priority={product.id === groups[0]?.items[0]?.id}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            <footer className="menuFooter">
              <Image src="/brand/sheger-mark-ink.png" alt="" width={38} height={38} />
              <p>
                <strong>{menu.restaurant.name}</strong>
                <span>Menus and prices update live from our kitchen. Ask a team member about allergies.</span>
              </p>
              <Link href="/">Visit the restaurant</Link>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}

function MenuCard({
  product,
  accent,
  priority = false,
}: {
  product: PublicProduct;
  accent: ReturnType<typeof accentFor>;
  priority?: boolean;
}) {
  return (
    <article className="menuCard">
      <DishImage image={product.image} name={product.name} accent={accent} priority={priority} />
      <div className="menuCardBody">
        <div className="menuCardTop">
          <h3>{product.name}</h3>
          <p className="menuPrice" aria-label={`${formatEtb(product.price)} Ethiopian Birr`}>
            <small>ETB</small> {formatEtb(product.price)}
            {product.unit === "kg" ? <em>/ kg</em> : null}
          </p>
        </div>
        {product.description ? <p className="menuDesc">{product.description}</p> : null}
      </div>
    </article>
  );
}
