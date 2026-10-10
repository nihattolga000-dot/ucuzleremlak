'use client';

import dynamic from 'next/dynamic';

const RealEstateIndexChart = dynamic(() => import('./RealEstateIndexChart'), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-zinc-100 animate-pulse rounded-xl border border-zinc-200"></div>
});

interface Props {
  location: string;
  price: number;
  area: number;
  type: string;
  status: string;
}

export default function RealEstateIndexChartWrapper(props: Props) {
  return <RealEstateIndexChart {...props} />;
}
