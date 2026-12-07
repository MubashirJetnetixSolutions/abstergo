'use client';
import { formatPrice } from '../lib/pricing';
import { motionQuery } from '../lib/motion/preferences';
import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import BrandShell from './brand/BrandShell';
import ProductsMotion from './ProductsMotion';
import SortDropdown from './SortDropdown';
import Link from './NavigationLink';
import { products } from '../lib/products';
import { loomicProducts } from '../lib/content/loomic-products';
import styles from './ProductsExperience.module.css';
const PAGE_SIZE = 6;
const collections = ['Abstergo', 'Loomic'];
const families = {
  VOLTIS: 'Power & charging',
  PULSE: 'Audio',
  PRECISION: 'Workspace',
  ERGONA: 'Seating',
};
const thumbnails = {
  'voltis-power-ultra': '/loomic/voltis-ultra-pair-cutout-v2.webp',
  'voltis-power-pro': '/loomic/voltis-pro-1.webp',
};
const catalog = {
  Abstergo: products.map((p) => ({ ...p, href: '/products/' + p.id })),
  Loomic: loomicProducts.map((p) => ({
    ...p,
    id: p.slug,
    brand: 'LOOMIC',
    type: families[p.pillar],
    image: thumbnails[p.slug] || p.images[0],
    spec: p.specs?.length
      ? p.specs
          .slice(0, 2)
          .map(([value, label]) => `${value} ${label}`)
          .join(' · ')
      : p.line,
    href: '/loomic/' + p.slug,
  })),
};
const initialFilters = () => ({ category: 'All', brand: 'All', query: '', sort: 'featured' });
export default function ProductsExperience() {
  const [collection, setCollection] = useState('Abstergo');
  const [filters, setFilters] = useState({ Abstergo: initialFilters(), Loomic: initialFilters() });
  const [pages, setPages] = useState({ Abstergo: 1, Loomic: 1 });
  const { category, brand, query, sort } = filters[collection];
  useEffect(() => {
    const c = new URLSearchParams(location.search).get('category');
    if (['Gaming', 'Creator', 'Business'].includes(c))
      setFilters((f) => ({ ...f, Abstergo: { ...f.Abstergo, category: c } }));
  }, []);
  const visible = useMemo(() => {
    const list = catalog[collection].filter(
      (p) =>
        (category === 'All' || p.type === category) &&
        (brand === 'All' || p.brand === brand) &&
        `${p.name} ${p.spec} ${p.brand}`.toLowerCase().includes(query.toLowerCase()),
    );
    return sort === 'name' ? list.sort((a, b) => a.name.localeCompare(b.name)) : list;
  }, [collection, category, brand, query, sort]);
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const page = Math.min(pages[collection], totalPages);
  const shown = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const categories = [...new Set(catalog[collection].map((p) => p.type))];
  const brands = [...new Set(catalog[collection].map((p) => p.brand))];
  function updateFilter(key, value) {
    setFilters((f) => ({ ...f, [collection]: { ...f[collection], [key]: value } }));
    setPages((p) => ({ ...p, [collection]: 1 }));
  }
  function reset() {
    setFilters((f) => ({ ...f, [collection]: initialFilters() }));
    setPages((p) => ({ ...p, [collection]: 1 }));
  }
  function switchCollection(next) {
    setCollection(next);
  }
  function handleTabKey(event) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? 'Abstergo'
        : event.key === 'End'
          ? 'Loomic'
          : collection === 'Abstergo'
            ? 'Loomic'
            : 'Abstergo';
    switchCollection(next);
    document.getElementById('collection-tab-' + next)?.focus();
  }
  function selectFromHero(next) {
    switchCollection(next);
  }
  function changePage(next) {
    setPages((p) => ({ ...p, [collection]: Math.max(1, Math.min(totalPages, next)) }));
    document.getElementById('product-results-heading')?.focus({ preventScroll: true });
    document.getElementById('product-collection')?.scrollIntoView({
      behavior: matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches
        ? 'instant'
        : 'smooth',
      block: 'start',
    });
  }
  return (
    <BrandShell>
      <div className={styles.page} data-products-page>
        <ProductsMotion />
        <section className={styles.hero} data-product-hero>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>THE ABSTERGO COLLECTION</span>
            <h1 className={styles.title} data-title>
              {['Find your', 'next advantage.'].map((line) => (
                <span className={styles.headlineLine} key={line}>
                  {line.split(' ').map((word) => (
                    <span className={styles.headlineMask} key={word}>
                      <span className="ab-word">{word}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p>
              For the work you believe in. The games you get lost in. And everything you’re ready to
              create.
            </p>
            <div className={styles.heroActions}>
              <a
                href="#product-collection"
                className={styles.primary}
                onClick={() => selectFromHero('Abstergo')}
              >
                Explore laptops
              </a>
              <a
                href="#product-collection"
                className={styles.secondary}
                onClick={() => selectFromHero('Loomic')}
              >
                Discover Loomic
              </a>
            </div>
            <div className={styles.heroFoot}>
              <span>Selected with expertise.</span>
              <span>Supported by Abstergo.</span>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <span className={styles.heroRing} data-product-ring aria-hidden="true" />
            <span className={styles.heroWord} data-product-word aria-hidden="true">
              PERFORM.
            </span>
            <img src="/products/rog-g16-hero.png" alt="ASUS ROG laptop" data-parallax />
            <span className={styles.heroChip}>Designed for your next move</span>
            <div className={styles.heroTag}>
              <span>IN THE SPOTLIGHT</span>
              <strong>ROG Zephyrus G16</strong>
              <Link href="/products/1">Discover the configuration</Link>
            </div>
          </div>
        </section>
        <div className={styles.collectionSwitch}>
          <div>
            <span className={styles.eyebrow}>TWO WORLDS. ONE COLLECTION.</span>
            <p>Choose what moves you.</p>
          </div>
          <div className={styles.brandTabs} role="tablist" aria-label="Product collection">
            {collections.map((c) => (
              <button
                type="button"
                role="tab"
                id={'collection-tab-' + c}
                aria-controls="collection-product-panel"
                aria-selected={collection === c}
                tabIndex={collection === c ? 0 : -1}
                key={c}
                onClick={() => switchCollection(c)}
                onKeyDown={handleTabKey}
              >
                <span>{c}</span>
                <small>{catalog[c].length}</small>
              </button>
            ))}
          </div>
        </div>
        <section className={styles.collection + ' ' + styles.tabCollection} id="product-collection">
          <div
            role="tabpanel"
            id="collection-product-panel"
            aria-labelledby={'collection-tab-' + collection}
            tabIndex={0}
          >
            <div className={styles.collectionHead}>
              <div>
                <span className={styles.eyebrow}>
                  {collection === 'Abstergo'
                    ? 'PERFORMANCE, SELECTED BY ABSTERGO'
                    : 'LOOMIC / THE EVERYDAY, ELEVATED'}
                </span>
                <h2 id="product-results-heading" tabIndex={-1}>
                  {collection} products<span>.</span>
                </h2>
              </div>
            </div>
            <div className={styles.layout}>
              <aside className={styles.sidebar}>
                <div className={styles.filterHeading}>
                  <SlidersHorizontal size={17} />
                  <strong>Find your fit</strong>
                  <button onClick={reset}>Reset</button>
                </div>
                <fieldset>
                  <legend>
                    {collection === 'Abstergo' ? 'Shop by experience' : 'Shop by collection'}
                  </legend>
                  {['All', ...categories].map((c) => (
                    <label key={c}>
                      <input
                        type="radio"
                        name="product-category"
                        checked={category === c}
                        onChange={() => updateFilter('category', c)}
                      />
                      <span>{c === 'All' ? 'All products' : c}</span>
                      <small>
                        {c === 'All'
                          ? catalog[collection].length
                          : catalog[collection].filter((p) => p.type === c).length}
                      </small>
                    </label>
                  ))}
                </fieldset>
                {brands.length > 1 && (
                  <fieldset>
                    <legend>Brand</legend>
                    {['All', ...brands].map((b) => (
                      <label key={b}>
                        <input
                          type="radio"
                          name="product-brand"
                          checked={brand === b}
                          onChange={() => updateFilter('brand', b)}
                        />
                        <span>{b === 'All' ? 'All brands' : b}</span>
                      </label>
                    ))}
                  </fieldset>
                )}
                <div className={styles.advisor}>
                  <span>
                    Good technology.
                    <br />
                    <strong>The right advice.</strong>
                  </span>
                  <p>Not sure where to start? Tell us what you need to do.</p>
                  <Link href="/contact">Find my solution</Link>
                </div>
              </aside>
              <div className={styles.results}>
                <div className={styles.toolbar}>
                  <label className={styles.search}>
                    <Search size={18} />
                    <input
                      type="search"
                      placeholder={
                        collection === 'Abstergo'
                          ? 'Search products or specifications'
                          : 'Find your Loomic essential'
                      }
                      aria-label={'Search ' + collection + ' products'}
                      value={query}
                      onChange={(e) => updateFilter('query', e.target.value)}
                    />
                  </label>
                  <div className={styles.sort}>
                    <span>Sort by</span>
                    <SortDropdown value={sort} onChange={(value) => updateFilter('sort', value)} />
                  </div>
                </div>
                <div className={styles.resultCount} role="status">
                  {visible.length
                    ? `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, visible.length)} of ${visible.length} ${collection} products`
                    : `No ${collection} products found`}
                </div>
                <div className={styles.grid} key={collection + '-' + page}>
                  {shown.map((p) => (
                    <article className={styles.card} key={p.id}>
                      <Link href={p.href} className={styles.image}>
                        <span>{p.type}</span>
                        <img src={p.image} alt={p.name} loading="lazy" />
                      </Link>
                      <div className={styles.cardBody}>
                        <span className={styles.brand}>{p.brand}</span>
                        <Link href={p.href}>
                          <h3>{p.name}</h3>
                        </Link>
                        <p>{p.spec}</p>
                        <div className={styles.cardFooter}>
                          <div>
                            <strong>{formatPrice(p)}</strong>
                          </div>
                          <Link
                            className={styles.buyNow}
                            href="/contact"
                            aria-label={'Buy now: ' + p.name}
                          >
                            Buy now
                          </Link>
                        </div>
                        <Link className={styles.details} href={p.href}>
                          View product
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
                {!visible.length && (
                  <div className={styles.empty}>
                    <Search size={28} />
                    <h3>Let’s try another search.</h3>
                    <p>No products match your selection.</p>
                    <button className={styles.primary} onClick={reset}>
                      Show all {collection} products
                    </button>
                  </div>
                )}
                {visible.length > 0 && (
                  <nav
                    className={styles.pagination}
                    aria-label={collection + ' product pagination'}
                  >
                    <span>
                      Page {page} of {totalPages}
                    </span>
                    <div>
                      <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => changePage(page - 1)}
                      >
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          type="button"
                          key={i}
                          aria-label={'Page ' + (i + 1)}
                          aria-current={page === i + 1 ? 'page' : undefined}
                          onClick={() => changePage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={page === totalPages}
                        onClick={() => changePage(page + 1)}
                      >
                        Next
                      </button>
                    </div>
                  </nav>
                )}
                <p className={styles.pricingNote}>
                  Contact an Abstergo advisor to discuss your purchase.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.bottomCallout} data-product-reveal>
          <div>
            <span className={styles.eyebrow}>MORE THAN A MODEL NUMBER</span>
            <h2>
              Make it yours.
              <br />
              <em>Build it with us.</em>
            </h2>
            <p>Need something made for your workflow? Start with a custom workstation.</p>
          </div>
          <Link className={styles.primary} href="/build-your-workstation">
            Build your workstation
          </Link>
        </section>
      </div>
    </BrandShell>
  );
}
