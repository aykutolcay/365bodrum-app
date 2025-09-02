
import DigitalMenuPage from './DigitalMenuPage';

export async function generateStaticParams() {
  return [
    { businessId: 'deniz-restaurant-bodrum' },
    { businessId: 'marmara-hotel-bodrum' },
    { businessId: 'spa-wellness-center' },
  ];
}

export default function Page({ params }: { params: { businessId: string } }) {
  return <DigitalMenuPage businessId={params.businessId} />;
}
