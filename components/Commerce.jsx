'use client';
import { formatPrice } from '../lib/pricing';
import SiteHeader from './SiteHeader';
import ProductReviews from './brand/ProductReviews';
import { useState } from 'react';
import Link from './NavigationLink';
import BrandMotion from './brand/BrandMotion';
import './brand/brand-pages.css';
import { products } from '../lib/products';
import { Plus, Minus, X, ShoppingBag, Menu, ShieldCheck, Wrench, Cpu, Check } from 'lucide-react';
export default function Commerce({ view, productId }) {
  const [filter, setFilter] = useState('All'),
    [query, setQuery] = useState(''),
    [request, setRequest] = useState(null);
  const product = products.find((p) => p.id === productId);
  function prepare(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setRequest({ type: view, details: fields });
  }
  const card = (p) => (
    <article className="store-card" key={p.id} data-reveal>
      <Link href={'/products/' + p.id} className="store-photo">
        <span>{p.type}</span>
        <img src={p.image} alt={p.name} />
      </Link>
      <small>{p.brand}</small>
      <Link href={'/products/' + p.id}>
        <h3>{p.name}</h3>
      </Link>
      <p>{p.spec}</p>
      <div className="store-card-bottom">
        <strong>{formatPrice(p)}</strong>
        <Link href={'/products/' + p.id} aria-label={'Why we recommend ' + p.name}>
          <span>Why we recommend it</span>
          <Plus size={16} />
        </Link>
      </div>
    </article>
  );
  return (
    <div className="store-shell ab-page ab-commerce">
      <BrandMotion />
      <SiteHeader />
      <main className="store-main">
        <div className="store-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          {view === 'product' ? (
            <>
              <Link href="/products">Products</Link>
              <span>/</span>
              {product.name}
            </>
          ) : (
            view
          )}
        </div>
        {view === 'shop' && (
          <>
            <div className="store-heading" data-reveal>
              <span className="eyebrow">SELECTED BY ABSTERGO</span>
              <h1>
                Selected for
                <br />
                <em>performance.</em>
              </h1>
              <p>
                We understand your needs, recommend the right technology and support you throughout
                its lifecycle.
              </p>
            </div>
            <div className="store-controls">
              <div>
                {['All', 'Gaming', 'Creator', 'Business'].map((f) => (
                  <button
                    key={f}
                    className={filter === f ? 'active' : ''}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand or model"
                aria-label="Search laptops"
              />
            </div>
            <div className="store-grid">
              {products
                .filter(
                  (p) =>
                    (filter === 'All' || p.type === filter) &&
                    (p.name + ' ' + p.brand).toLowerCase().includes(query.toLowerCase()),
                )
                .map(card)}
            </div>
            {!products.some(
              (p) =>
                (filter === 'All' || p.type === filter) &&
                (p.name + ' ' + p.brand).toLowerCase().includes(query.toLowerCase()),
            ) && (
              <p className="store-empty">No matching laptops. Try another search or category.</p>
            )}
          </>
        )}
        {view === 'product' && (
          <>
            <div className="store-product">
              <div className="store-product-image" data-reveal>
                <span>
                  {product.type} / {product.brand}
                </span>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="store-product-copy" data-reveal>
                <span className="eyebrow">
                  {product.brand} / {product.tag}
                </span>
                <h1>{product.name}</h1>
                <h2>{product.line}</h2>
                <p>{product.spec}</p>
                <p>{product.recommendation}</p>
                <Link className="store-inline-link" href="/contact">
                  Talk to an Advisor ↗
                </Link>
                <div className="store-price">
                  <strong>{formatPrice(product)}</strong>
                </div>
                <Link className="button orange" href="/contact">
                  Buy now
                </Link>
                <div className="store-product-notes">
                  <span>
                    <ShieldCheck size={20} /> Expert configuration advice
                  </span>
                  <span>
                    <Wrench size={20} /> Repair & upgrade support
                  </span>
                </div>
              </div>
            </div>
            <ProductReviews key={product.id} product={product} />
            <section className="store-related">
              <h2>More possibilities.</h2>
              <div className="store-grid">
                {products
                  .filter((p) => p.id !== product.id)
                  .slice(0, 3)
                  .map(card)}
              </div>
            </section>
          </>
        )}
        {['contact', 'repair'].includes(view) && (
          <>
            <div className="store-heading" data-reveal>
              <span className="eyebrow">
                {view === 'repair' ? 'DIAGNOSTICS & UPGRADES' : 'LET’S CONNECT'}
              </span>
              <h1>
                {view === 'repair' ? (
                  <>
                    Bring it
                    <br />
                    <em>back to life.</em>
                  </>
                ) : (
                  <>
                    Let’s talk about
                    <br />
                    <em>what’s next.</em>
                  </>
                )}
              </h1>
            </div>
            <div className="store-form-layout">
              <div>
                {view === 'repair' ? (
                  <>
                    <h2>Tell us about your laptop.</h2>
                    <p>
                      Share its brand, model and symptoms. Our team will need to assess the hardware
                      before confirming repair work.
                    </p>
                    <div className="store-service-list">
                      <span>
                        <Cpu /> Hardware diagnostics
                      </span>
                      <span>
                        <Wrench /> Repairs & upgrades
                      </span>
                      <span>
                        <ShieldCheck /> Configuration advice
                      </span>
                    </div>
                  </>
                ) : view === 'checkout' ? (
                  <>
                    <h2>Your selected laptops</h2>
                    {items.length ? (
                      items.map((p) => (
                        <div className="store-quote-item" key={p.id}>
                          <img src={p.image} alt="" />
                          <span>
                            {p.name}
                            <small>Quantity: {p.quantity}</small>
                          </span>
                        </div>
                      ))
                    ) : (
                      <p>
                        Your cart is empty. <Link href="/shop">Explore laptops</Link> before
                        preparing a quote.
                      </p>
                    )}
                    <p>
                      Prices and availability require confirmation. Online payments and order
                      submission are not connected yet.
                    </p>
                  </>
                ) : (
                  <>
                    <h2>The right advice starts here.</h2>
                    <p>
                      Tell us how you work, what you play and the budget you have in mind. We’ll
                      help you narrow down the right machine.
                    </p>
                    <Link className="store-inline-link" href="/repair">
                      Need a repair? Visit our repair page.
                    </Link>
                  </>
                )}
              </div>
              {request ? (
                <div className="store-form store-request-ready">
                  <Check size={34} />
                  <h2>Your request is prepared.</h2>
                  <p>
                    No message or order has been sent. Download this request to keep the details;
                    delivery will be connected with the business contact information.
                  </p>
                  <a
                    className="button orange"
                    download="Abstergo-request.json"
                    href={
                      'data:application/json;charset=utf-8,' +
                      encodeURIComponent(JSON.stringify(request, null, 2))
                    }
                  >
                    Download request
                  </a>
                  <button className="store-inline-link" onClick={() => setRequest(null)}>
                    Edit request
                  </button>
                </div>
              ) : (
                <form className="store-form" onSubmit={prepare}>
                  <label>
                    Your name
                    <input required name="name" autoComplete="name" placeholder="Full name" />
                  </label>
                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                    />
                  </label>
                  {view === 'repair' && (
                    <label>
                      Laptop model
                      <input required name="model" placeholder="Brand and model" />
                    </label>
                  )}
                  <label>
                    {view === 'repair' ? 'Describe the issue' : 'What do you need?'}
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder={
                        view === 'repair'
                          ? 'Symptoms, when it started, previous repairs…'
                          : 'Your usage, budget and preferred configuration…'
                      }
                    />
                  </label>
                  <p className="store-form-note">
                    This prepares a request on your device. It does not send a message or place an
                    order.
                  </p>
                  <button className="button orange" type="submit">
                    Prepare my request <Plus size={18} />
                  </button>
                </form>
              )}
            </div>
          </>
        )}
        {view === 'about' && (
          <>
            <div className="store-heading" data-reveal>
              <span className="eyebrow">ABSTERGO TECHNOLOGY</span>
              <h1>
                Precise technology.
                <br />
                <em>Human expertise.</em>
              </h1>
              <p>
                A destination for gaming, creator and business laptops, with advice and repair
                support along the way.
              </p>
            </div>
            <div className="store-about-image">
              <img src={products[0].image} alt="ASUS ROG gaming laptop" />
              <div>
                <h2>
                  The machine matters.
                  <br />
                  So does the advice.
                </h2>
                <p>
                  Choose around your actual software, everyday needs and budget. Explore the
                  collection, compare your favorites and ask about available configurations.
                </p>
                <Link className="button orange" href="/shop">
                  Explore laptops <Plus size={18} />
                </Link>
              </div>
            </div>
            <div className="store-values">
              {[
                [
                  ShieldCheck,
                  'Choose with care',
                  'Select a configuration around the work and games that matter to you.',
                ],
                [
                  Cpu,
                  'Understand your options',
                  'Get clear guidance on performance, displays and everyday portability.',
                ],
                [
                  Wrench,
                  'Keep moving forward',
                  'Ask about hardware assessment, repairs and upgrades for your current laptop.',
                ],
              ].map(([Icon, title, text]) => (
                <article key={title}>
                  <Icon size={28} />
                  <h2>{title}</h2>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
      <footer className="store-footer">
        <div>
          <Link href="/">
            <img src="/logo-white.png" alt="Abstergo Technology" />
          </Link>
          <p>
            The right technology.
            <br />
            In the right hands.
          </p>
        </div>
        <nav>
          <Link href="/shop">Shop laptops</Link>
          <Link href="/repair">Repair & upgrades</Link>
          <Link href="/about">Our expertise</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/business">Business solutions</Link>
          <Link href="/support">Support</Link>
          <Link href="/blog">Abstergo Journal</Link>
        </nav>
        <span>© {new Date().getFullYear()} Abstergo Technology</span>
      </footer>
    </div>
  );
}
