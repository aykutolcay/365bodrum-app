
import BlogDetail from './BlogDetail';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  return <BlogDetail productId={params.id} />;
}
