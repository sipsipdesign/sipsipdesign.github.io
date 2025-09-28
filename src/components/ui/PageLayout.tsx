import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { PageLayoutProps } from '@/types';

export default function PageLayout({ children, className = '' }: PageLayoutProps) {
  return (
    <div className={`min-h-screen bg-white ${className}`}>
      <Navigation />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
}