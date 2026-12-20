import Image from "next/image";
import Link from "next/link";
import { DishImage, accentFor } from "@/components/DishImage";
import { PlatterArt } from "@/components/PlatterArt";
import { restaurant } from "@/content/restaurant";
import { formatEtb } from "@/lib/format";
import { getPublicMenu } from "@/lib/gebeta-api";
import type { PublicMenu, PublicProduct } from "@/lib/menu-schema";
import { absoluteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let menu: PublicMenu | null = null;
  try {
    menu = await getPublicMenu();
  } catch {
    menu = null;
  }

  const preview = pickPreview(menu);
  const hasVisitDetails = Boolean(
    restaurant.address || restaurant.phone || restaurant.hours.length || restaurant.mapsUrl,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.heroText,
    servesCuisine: ["Ethiopian", "Habesha"],
    url: absoluteUrl("/"),
    hasMenu: absoluteUrl("/menu"),
    ...(restaurant.phone ? { telephone: restaurant.phone } : {}),
    ...(restaurant.address
      ? { address: { "@type": "PostalAddress", streetAddress: restaurant.address, addressLocality: "Addis Ababa", addressCountry: "ET" } }
      : {}),
    ...(restaurant.instagram ? { sameAs: [restaurant.instagram] } : {}),
  };

  return (
    <main className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="hero">
        <div className="heroGrain" aria-hidden="true" />
        <header className="wrap heroNav">
          <Link href="/" className="brand brandOnDark" aria-label="Sheger Gebeta home">
            <Image src="/brand/sheger-mark.png" alt="" width={46} height={46} priority />
            <span>
              <strong>Sheger Gebeta</strong>
              <small>Ethiopian kitchen</small>
            </span>
          </Link>
          <nav className="heroNavLinks" aria-label="Main navigation">
            <a href="#from-our-kitchen">From our kitchen</a>
            <a href="#story">Our story</a>
            <a href="#visit">Visit</a>
          </nav>
          <Link href="/menu" className="btn btnSpice heroNavCta">
            View menu <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="wrap heroBody">
          <div className="heroCopy">
            <p className="eyebrow eyebrowLight">{restaurant.eyebrow}</p>
            <h1>
              Food made for <em>sharing,</em> rooted in Sheger.
            </h1>
            <p className="heroText">{restaurant.heroText}</p>
            <div className="heroActions">
              <Link href="/menu" className="btn btnCream btnLarge">
                {restaurant.menuCta} <span aria-hidden="true">→</span>
              </Link>
              <a href="#story" className="textLink textLinkLight">
                {restaurant.storyCta} <span aria-hidden="true">↓</span>
              </a>
            </div>
            <ul className="heroNotes" aria-label="Good to know">
              <li>
                <span aria-hidden="true">✦</span> Cooked to order
              </li>
              <li>
                <span aria-hidden="true">✦</span> Made for the table
              </li>
              <li>
                <span aria-hidden="true">✦</span> Live menu &amp; prices
              </li>
            </ul>
          </div>

          <div className="heroArt">
            <div className="heroArtRing" aria-hidden="true" />
            {restaurant.heroImage ? (
              <div className="heroPhotoFrame">
                <Image
                  src={restaurant.heroImage}
                  alt="A spread of dishes at Sheger Gebeta"
                  fill
                  priority
                  sizes="(max-width: 920px) 90vw, 520px"
                  className="heroPhoto"
                />
              </div>
            ) : (
              <PlatterArt />
            )}
            <div className="heroTag heroTagTop">
              <span className="heroTagDot dotSpice" aria-hidden="true" />
              <span>
                <small>House favourite</small>
                <strong>Injera &amp; slow-spiced wot</strong>
              </span>
            </div>
            <div className="heroTag heroTagBottom">
              <small>Scan at your table</small>
              <strong>Menus live online</strong>
              <span className="heroTagArrow" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </div>

        <div className="heroMarquee" aria-hidden="true">
          <div className="heroMarqueeTrack">
            <span>Berbere &amp; mitmita</span><i>✦</i>
            <span>Injera, fresh from the clay</span><i>✦</i>
            <span>Tibs from the fire</span><i>✦</i>
            <span>Coffee, slowly poured</span><i>✦</i>
            <span>Berbere &amp; mitmita</span><i>✦</i>
            <span>Injera, fresh from the clay</span><i>✦</i>
            <span>Tibs from the fire</span><i>✦</i>
            <span>Coffee, slowly poured</span><i>✦</i>
          </div>
        </div>
      </section>

      <section className="previewSection" id="from-our-kitchen">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">From our kitchen</p>
              <h2>A first look at the table.</h2>
            </div>
            <p className="sectionIntro">
              This is a live taste of what is cooking. Open the full menu for every dish, drink
              and today&apos;s price.
            </p>
          </div>

          {preview.length > 0 ? (
            <>
              <div className="previewGrid">
                {preview.map((product, index) => (
                  <article className="previewCard" key={product.id}>
                    <DishImage
                      image={product.image}
                      name={product.name}
                      accent={accentFor(index)}
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      priority={index === 0}
                    />
                    <div className="previewCardBody">
                      <div className="previewCardMeta">
                        <span>{menu?.categories.find((c) => c.id === product.categoryId)?.name}</span>
                        <strong>
                          <small>ETB</small> {formatEtb(product.price)}
                          {product.unit === "kg" ? <em>/ kg</em> : null}
                        </strong>
                      </div>
                      <h3>{product.name}</h3>
                      {product.description ? <p>{product.description}</p> : null}
                    </div>
                  </article>
                ))}
              </div>
              <div className="previewFoot">
                <p>
                  {menu ? `${menu.products.length} items on today’s menu.` : ""} Prices and dishes
                  update straight from our kitchen.
                </p>
                <Link href="/menu" className="btn btnDark">
                  Open the full menu <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          ) : (
            <div className="previewEmpty">
              <div className="previewEmptyArt" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div>
                <h3>Our full menu is set at the table.</h3>
                <p>
                  Open the online menu to see every dish we are serving, with live prices in
                  Ethiopian Birr.
                </p>
                <Link href="/menu" className="btn btnDark">
                  Explore the menu <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="storySection" id="story">
        <div className="wrap storyLayout">
          <div className="storyLead">
            <p className="eyebrow">Our story</p>
            <h2>{restaurant.storyTitle}</h2>
            <p>{restaurant.storyIntro}</p>
            <div className="storyStamp" aria-hidden="true">
              <Image src="/brand/sheger-mark-ink.png" alt="" width={52} height={52} />
              <span>
                <strong>Sheger Gebeta</strong>
                <small>Pull up a chair</small>
              </span>
            </div>
          </div>
          <ol className="storyValues">
            {restaurant.values.map((value) => (
              <li key={value.number}>
                <span className="storyNumber">{value.number}</span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="visitSection" id="visit">
        <div className="wrap">
          <div className="visitPanel">
            <div className="visitPattern" aria-hidden="true" />
            <div className="visitCopy">
              <p className="eyebrow eyebrowLight">Visit us</p>
              <h2>{restaurant.visitTitle}</h2>
              <p>{restaurant.visitText}</p>
              <Link href="/menu" className="btn btnCream btnLarge">
                Preview the menu <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="visitDetails">
              {hasVisitDetails ? (
                <dl>
                  {restaurant.address ? (
                    <div>
                      <dt>Find us</dt>
                      <dd>{restaurant.address}</dd>
                    </div>
                  ) : null}
                  {restaurant.hours.length ? (
                    <div>
                      <dt>Opening hours</dt>
                      <dd>
                        {restaurant.hours.map((row) => (
                          <span key={row.days}>
                            <b>{row.days}</b> {row.time}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {restaurant.phone ? (
                    <div>
                      <dt>Call us</dt>
                      <dd>
                        <a href={`tel:${restaurant.phone}`}>{restaurant.phone}</a>
                      </dd>
                    </div>
                  ) : null}
                  {restaurant.instagram ? (
                    <div>
                      <dt>Follow along</dt>
                      <dd>
                        <a href={restaurant.instagram} rel="noreferrer" target="_blank">
                          Instagram
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : (
                <div className="visitPlaceholder">
                  <span className="visitPlaceholderIcon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
                      <circle cx="12" cy="10" r="2.4" />
                    </svg>
                  </span>
                  <strong>Our door is almost ready to share.</strong>
                  <p>{restaurant.placeholderNote}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="landingFooter">
        <div className="wrap landingFooterInner">
          <Link href="/" className="brand" aria-label="Sheger Gebeta home">
            <Image src="/brand/sheger-mark-ink.png" alt="" width={42} height={42} />
            <span>
              <strong>Sheger Gebeta</strong>
              <small>Ethiopian kitchen</small>
            </span>
          </Link>
          <p>Food made for sharing. Menus and prices live from our ERP.</p>
          <div className="footerLinks">
            <Link href="/menu">Menu</Link>
            <a href="#story">Story</a>
            <a href="#visit">Visit</a>
          </div>
        </div>
      </footer>

      <div className="mobileMenuBar">
        <Link href="/menu" className="btn btnDark">
          View the menu <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}

function pickPreview(menu: PublicMenu | null): PublicProduct[] {
  if (!menu || menu.products.length === 0) return [];
  const withImages = menu.products.filter((product) => product.image);
  const pool = withImages.length >= 3 ? withImages : menu.products;
  const picked: PublicProduct[] = [];
  const usedCategories = new Set<number>();
  for (const product of pool) {
    if (picked.length >= 3) break;
    if (!usedCategories.has(product.categoryId)) {
      picked.push(product);
      usedCategories.add(product.categoryId);
    }
  }
  for (const product of pool) {
    if (picked.length >= 3) break;
    if (!picked.includes(product)) picked.push(product);
  }
  return picked;
}
