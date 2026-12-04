import CampaignList from './components/CampaignList';
import AdBar from './components/AdBar';
import Hero from './components/Hero';
import { FilterDrawerProvider } from './components/FilterDrawer';
import InstallGuideProvider from './components/InstallGuide';
import { InfoModalProvider } from './components/InfoModal';
import type { Metadata } from 'next';

const homeUrl = 'https://scan.reviewerscanner.com/';
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: '체험단 스캐너',
  url: homeUrl,
};

export const metadata: Metadata = {
  alternates: { canonical: homeUrl },
};

export default function Home() {
  return (
    <FilterDrawerProvider>
    <InstallGuideProvider>
    <InfoModalProvider>
    <main className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      {/* Hero Section (모바일에서는 오른쪽 끝에 필터 버튼) */}
      <Hero />

      {/* Main Content */}
      <div>
        <CampaignList />
      </div>

      {/* 하단 광고 (종류는 app/lib/adConfig.ts) */}
      <AdBar />
    </main>
    </InfoModalProvider>
    </InstallGuideProvider>
    </FilterDrawerProvider>
  );
}
