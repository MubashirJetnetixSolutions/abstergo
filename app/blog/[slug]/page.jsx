import { notFound } from 'next/navigation';
import { guides } from '../../../lib/content/insights';
import { BlogArticle } from '../../../components/brand/BlogExperience';
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = guides.find((a) => a.slug === slug);
  return {
    title: article ? `${article.title} — Abstergo Journal` : 'Story not found — Abstergo',
    description: article?.summary,
    openGraph: { title: article?.title, description: article?.summary, type: 'article' },
  };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const article = guides.find((a) => a.slug === slug);
  if (!article) notFound();
  return <BlogArticle article={article} />;
}
