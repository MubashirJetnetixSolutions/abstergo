'use client';
import { motionQuery } from '../../lib/motion/preferences';
import { useEffect, useRef, useState } from 'react';
import { Star, ShieldCheck, Camera, ArrowUpRight, X, Pencil, Trash2, Check } from 'lucide-react';
import s from './ProductReviews.module.css';
import { reviewProductKey, reviewProductPath } from '../../lib/reviews/catalog';
import { demoReviews, publishedReviews } from '../../lib/reviews/demo';
function Stars({ rating, size = 17 }) {
  return (
    <div className={s.stars} aria-label={rating + ' out of 5'}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} fill={n <= rating ? 'currentColor' : 'none'} />
      ))}
    </div>
  );
}
const PAGE_SIZE = 6;
const demoStorageKey = (key) => 'abstergo-demo-review:' + key;
function localReviews(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(demoStorageKey(key)) || '[]');
    return Array.isArray(saved)
      ? saved
          .filter(
            (r) =>
              r.id === 'my-demo-review' &&
              Number.isInteger(r.rating) &&
              r.rating >= 1 &&
              r.rating <= 5 &&
              typeof r.name === 'string' &&
              typeof r.role === 'string' &&
              typeof r.text === 'string' &&
              Number.isFinite(Date.parse(r.updatedAt)),
          )
          .map((r) => ({
            ...r,
            media: [],
            status: 'published',
            demo: true,
            example: false,
            canEdit: true,
            canDelete: false,
            canModerate: false,
            purchaseVerified: false,
          }))
      : [];
  } catch {
    return [];
  }
}
function ReviewCard({ review: r, product, onEdit, onAction, busy }) {
  const [confirm, setConfirm] = useState(false),
    [verified, setVerified] = useState(r.purchaseVerified);
  return (
    <article className={s.card}>
      <div className={s.cardHeading}>
        <Stars rating={r.rating} />
        {r.status === 'pending' && <small className={s.pending}>Pending approval</small>}
      </div>
      <div className={s.reviewMeta}>
        <span>
          {r.example ? 'Example review' : r.demo ? 'Your demo review' : 'Customer review'}
        </span>
        <time dateTime={r.updatedAt}>
          {new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
          }).format(new Date(r.updatedAt))}
        </time>
      </div>
      <blockquote>{r.text}</blockquote>
      <strong>
        {r.name} — {r.role}
      </strong>
      <span>{product.name}</span>
      {r.purchaseVerified ? (
        <small className={s.verified}>
          <ShieldCheck size={14} /> Verified buyer
        </small>
      ) : (
        <small>Purchase not verified</small>
      )}
      {r.status === 'pending' && (
        <p className={s.notice}>Visible only to the writer and site owner until approved.</p>
      )}
      <div className={s.media}>
        {r.media.map((m, i) =>
          m.type === 'video' ? (
            <video
              key={m.src + '-' + r.version}
              src={m.src}
              controls
              preload="metadata"
              aria-label={m.alt || 'Customer video'}
            />
          ) : (
            <img
              key={m.src + '-' + r.version}
              src={m.src}
              alt={m.alt || 'Customer product photo'}
              loading="lazy"
            />
          ),
        )}
      </div>
      <div className={s.cardActions}>
        <div className={s.actionRow}>
          {r.canEdit && (
            <button className={s.editAction} disabled={busy} onClick={() => onEdit(r)}>
              <span className={s.actionIcon}>
                <Pencil size={15} />
              </span>{' '}
              Edit my review <ArrowUpRight size={13} />
            </button>
          )}
          {r.canDelete && (
            <button
              className={s.remove}
              disabled={busy}
              aria-expanded={confirm}
              onClick={() => setConfirm(!confirm)}
            >
              <Trash2 size={15} /> Remove
            </button>
          )}
        </div>
        {r.canModerate && (
          <div className={s.moderation}>
            <label className={s.verifyToggle}>
              <input
                type="checkbox"
                role="switch"
                checked={verified}
                onChange={(e) => setVerified(e.target.checked)}
              />
              <span className={s.switchTrack} aria-hidden="true">
                <span />
              </span>
              <span className={s.verifyCopy}>
                <strong>Purchase check</strong>
                <small>
                  {verified
                    ? 'I have checked this purchase'
                    : 'Confirm after checking the purchase'}
                </small>
              </span>
            </label>
            <button
              className={s.verifyAction}
              disabled={busy}
              onClick={() => onAction(r, 'approve', verified)}
            >
              <Check size={15} />
              {r.status === 'pending' ? 'Approve & publish' : 'Save verification'}
            </button>
          </div>
        )}
        {r.canDelete && confirm && (
          <div className={s.removeConfirm}>
            <div>
              <Trash2 size={17} />
              <span>
                <strong>Remove this review?</strong>
                <small>It will be hidden from the site.</small>
              </span>
            </div>
            <div>
              <button className={s.cancelRemove} onClick={() => setConfirm(false)}>
                Keep review
              </button>
              <button
                className={s.confirmRemove}
                disabled={busy}
                onClick={() => onAction(r, 'delete')}
              >
                Yes, remove
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
export default function ProductReviews({ product }) {
  const productKey = reviewProductKey(product);
  const [filterRating, setFilterRating] = useState(0);
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ authenticated: false, isOwner: false, reviews: [] }),
    [loading, setLoading] = useState(true),
    [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null),
    [rating, setRating] = useState(0),
    [files, setFiles] = useState([]),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  const urls = useRef([]),
    formRef = useRef(null),
    alive = useRef(true);
  const load = async () => {
    const response = await fetch('/api/reviews?product=' + encodeURIComponent(productKey), {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || 'Reviews could not be loaded.');
    if (alive.current)
      setData(
        body.demo
          ? {
              demo: true,
              authenticated: true,
              isOwner: false,
              reviews: [...localReviews(productKey), ...demoReviews(product)],
            }
          : body,
      );
  };
  useEffect(() => {
    alive.current = true;
    setLoading(true);
    load()
      .catch((e) => {
        if (alive.current) setError(e.message);
      })
      .finally(() => {
        if (alive.current) setLoading(false);
      });
    return () => {
      alive.current = false;
      urls.current.forEach(URL.revokeObjectURL);
    };
  }, [productKey]);
  const reviews = data.reviews,
    published = reviews.filter((r) => r.status === 'published'),
    average = published.length ? published.reduce((n, r) => n + r.rating, 0) / published.length : 0,
    myReview = reviews.find((r) => r.canEdit);
  const filtered = publishedReviews(reviews, filterRating, sort);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleReviews = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const pendingReviews = reviews.filter((r) => r.status !== 'published');
  const clearFiles = () => {
    urls.current.forEach(URL.revokeObjectURL);
    urls.current = [];
    setFiles([]);
  };
  const start = (review = null) => {
    clearFiles();
    setEditing(review);
    setRating(review?.rating || 0);
    setOpen(true);
    setError('');
    setMessage('');
    requestAnimationFrame(() =>
      formRef.current?.scrollIntoView({
        behavior: matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      }),
    );
  };
  const choose = (e) => {
    clearFiles();
    const selected = [...e.target.files];
    if (
      selected.length > 4 ||
      selected.reduce((n, f) => n + f.size, 0) > 3 * 1024 * 1024 ||
      selected.some(
        (f) =>
          !['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'].includes(f.type),
      )
    ) {
      setError(
        'Choose up to 4 JPG, PNG, WebP, MP4 or WebM files, with a combined size of 3 MB or less.',
      );
      e.target.value = '';
      return;
    }
    setError('');
    urls.current = selected.map((f) => URL.createObjectURL(f));
    setFiles(selected.map((f, i) => ({ name: f.name, type: f.type, url: urls.current[i] })));
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!rating) {
      setError('Please select a star rating.');
      return;
    }
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const form = new FormData(e.currentTarget);
      form.set('rating', String(rating));
      form.set('productSlug', productKey);
      if (data.demo) {
        const text = String(form.get('review') || '').trim();
        const name = String(form.get('name') || '').trim();
        const role = String(form.get('role') || '').trim();
        if (!name || !role || text.length < 20 || text.length > 2500)
          throw new Error('Enter your name, role and a review of 20–2,500 characters.');
        const review = {
          id: 'my-demo-review',
          name,
          role,
          rating,
          text,
          status: 'published',
          purchaseVerified: false,
          media: [],
          version: (editing?.version || 0) + 1,
          updatedAt: new Date().toISOString(),
          canEdit: true,
          canDelete: false,
          canModerate: false,
          demo: true,
        };
        localStorage.setItem(demoStorageKey(productKey), JSON.stringify([review]));
        await load();
        setOpen(false);
        setFilterRating(0);
        setPage(1);
        setMessage('Demo review saved on this browser. It is not shared with other visitors.');
        return;
      }
      if (editing) form.set('version', String(editing.version));
      const response = await fetch('/api/reviews' + (editing ? '/' + editing.id : ''), {
        method: editing ? 'PATCH' : 'POST',
        body: form,
        credentials: 'same-origin',
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Your review could not be saved.');
      setOpen(false);
      clearFiles();
      await load();
      setMessage(body.message);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const action = async (review, type, purchaseVerified = false) => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/reviews/' + review.id, {
        method: type === 'delete' ? 'DELETE' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: type, version: review.version, purchaseVerified }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'The review could not be updated.');
      await load();
      setMessage(body.message);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className={s.section} id="proof">
      {data.demo && (
        <p className={s.demoBanner}>
          <strong>Demo preview</strong> The feedback below is sample content. Your demo review stays
          in this browser. Connect the review backend to show real customer feedback.
        </p>
      )}
      <div className={s.heading}>
        <div>
          <span className={s.kicker}>REVIEWS & CUSTOMER STORIES</span>
          <h2>
            Real people.
            <br />
            <span>Everyday proof.</span>
          </h2>
        </div>
        <div className={s.summary}>
          <Stars rating={Math.round(average)} size={24} />
          <strong>
            {published.length ? average.toFixed(1) + ' / 5' : 'Your story starts here.'}
          </strong>
          <span>
            {loading
              ? 'Loading reviews…'
              : published.length
                ? published.length +
                  (data.demo
                    ? ' demo reviews'
                    : ' published ' + (published.length === 1 ? 'review' : 'reviews'))
                : 'No published reviews yet'}
          </span>
          {data.authenticated ? (
            <button
              className={s.button}
              disabled={loading || busy}
              onClick={() => start(myReview || null)}
            >
              {myReview ? 'Edit my review' : 'Write a review'} <ArrowUpRight size={17} />
            </button>
          ) : (
            <a
              className={s.button}
              target="_top"
              href={
                '/sign-in?returnTo=' + encodeURIComponent(reviewProductPath(product) + '#proof')
              }
            >
              Sign in to write a review <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
      <div className={s.criteria}>
        <span>
          <Star size={17} /> Star rating
        </span>
        <span>
          <ShieldCheck size={17} /> Verified purchases
        </span>
        {!data.demo && (
          <span>
            <Camera size={17} /> Photos & video
          </span>
        )}
        <span>Professional role</span>
        <span>Product purchased</span>
      </div>
      {data.isOwner && (
        <p className={s.ownerNote}>
          Owner controls: approve reviews, confirm purchases and remove reviews. Only the original
          writer can edit the review text.
        </p>
      )}
      {message && (
        <p role="status" className={s.success}>
          {message}
        </p>
      )}
      {error && (
        <p role="alert" className={s.error}>
          {error}
        </p>
      )}
      {published.length > 0 && (
        <>
          <div className={s.breakdown} aria-label="Rating breakdown">
            {[5, 4, 3, 2, 1].map((value) => {
              const count = published.filter((r) => r.rating === value).length;
              return (
                <button
                  type="button"
                  key={value}
                  aria-pressed={filterRating === value}
                  onClick={() => {
                    setFilterRating(filterRating === value ? 0 : value);
                    setPage(1);
                  }}
                >
                  <span>
                    {value} <Star size={13} />
                  </span>
                  <span className={s.ratingTrack}>
                    <span style={{ width: `${(count / published.length) * 100}%` }} />
                  </span>
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
          <div className={s.reviewToolbar}>
            <button
              type="button"
              className={s.resetFilter}
              onClick={() => {
                setFilterRating(0);
                setPage(1);
              }}
            >
              {filterRating ? `${filterRating}-star reviews · Show all` : 'All reviews'}
            </button>
            <div role="group" aria-label="Sort reviews">
              {[
                ['newest', 'Newest'],
                ['highest', 'Highest rated'],
                ['lowest', 'Lowest rated'],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={sort === value}
                  onClick={() => {
                    setSort(value);
                    setPage(1);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      {reviews.length ? (
        <div className={s.cards}>
          {[...pendingReviews, ...visibleReviews].map((r) => (
            <ReviewCard
              key={r.id + '-' + r.version}
              review={r}
              product={product}
              onEdit={start}
              onAction={action}
              busy={busy}
            />
          ))}
        </div>
      ) : (
        !loading && (
          <div className={s.empty}>
            <div className={s.emptyNumber}>01</div>
            <div>
              <h3>Be the first perspective.</h3>
              <p>
                Tell us how {product.name} fits into your day. Share your role, your experience and
                the details that matter to you.
              </p>
            </div>
            <span className={s.verificationNote}>
              <ShieldCheck size={20} /> A “Verified buyer” badge is shown only after Abstergo checks
              the purchase.
            </span>
          </div>
        )
      )}
      {!!published.length && !filtered.length && (
        <p className={s.notice}>
          No reviews with this rating yet. Choose another rating or show all.
        </p>
      )}
      {totalPages > 1 && (
        <nav className={s.reviewPagination} aria-label="Review pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}
      {open && data.authenticated && (
        <div className={s.composer} ref={formRef}>
          <div className={s.composerHeading}>
            <div>
              <span className={s.kicker}>YOUR EXPERIENCE, IN YOUR WORDS.</span>
              <h3>{editing ? 'Edit your review.' : 'Write your review.'}</h3>
            </div>
            <button
              aria-label="Close review form"
              onClick={() => {
                setOpen(false);
                clearFiles();
              }}
            >
              <X size={21} />
            </button>
          </div>
          <p className={s.notice}>
            {data.demo
              ? 'Try the form below. This saves a demo on your browser only.'
              : 'Your review is linked to your signed-in account. New reviews and edits are checked by the site owner before publication. Your name and role appear with your review.'}
          </p>
          <form key={editing?.id || 'new'} onSubmit={submit}>
            <fieldset>
              <legend>Your rating *</legend>
              <div className={s.ratingInput}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n}>
                    <input
                      type="radio"
                      name="rating"
                      value={n}
                      checked={rating === n}
                      onChange={() => setRating(n)}
                    />
                    <Star size={28} fill={n <= rating ? 'currentColor' : 'none'} />
                    <span>
                      {n} {n === 1 ? 'star' : 'stars'}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={s.formGrid}>
              <label>
                Your name *
                <input
                  name="name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  defaultValue={editing?.name || ''}
                />
              </label>
              <label>
                Professional role *
                <input
                  name="role"
                  required
                  maxLength={100}
                  placeholder="Architect, student, engineer…"
                  defaultValue={editing?.role || ''}
                />
              </label>
              <label>
                Product purchased
                <input value={product.name} readOnly />
              </label>
            </div>
            <label>
              Your experience *
              <textarea
                name="review"
                required
                minLength={20}
                maxLength={2500}
                rows={4}
                defaultValue={editing?.text || ''}
                placeholder="How does this product fit into your day?"
              />
            </label>
            {!data.demo && (
              <label className={s.upload}>
                <Camera size={23} />
                <strong>{editing ? 'Replace photos or videos' : 'Add photos or videos'}</strong>
                <span>Up to 4 files · 3 MB combined · JPG, PNG, WebP, MP4, WebM</span>
                <input
                  name="media"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  multiple
                  onChange={choose}
                />
              </label>
            )}
            {editing?.media.length > 0 && !files.length && (
              <p className={s.notice}>
                Your current photos/videos will be kept. Choose new files only if you want to
                replace them.
              </p>
            )}
            {files.length > 0 && (
              <div className={s.media}>
                {files.map((f) =>
                  f.type.startsWith('video') ? (
                    <video key={f.url} src={f.url} controls preload="metadata" />
                  ) : (
                    <img key={f.url} src={f.url} alt={'Your selected photo: ' + f.name} />
                  ),
                )}
              </div>
            )}
            <button className={s.button} disabled={busy} type="submit">
              {busy
                ? 'Saving…'
                : data.demo
                  ? 'Save demo review'
                  : editing
                    ? 'Save changes'
                    : 'Submit for approval'}{' '}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
