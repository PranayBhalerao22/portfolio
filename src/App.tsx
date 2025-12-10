import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Portfolio } from './pages/Portfolio';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';

type Page = 'home' | 'about' | 'portfolio' | 'blog' | 'blog-post' | 'contact' | 'login' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [blogPostSlug, setBlogPostSlug] = useState<string>('');

  useEffect(() => {
    document.title = getPageTitle(currentPage);
  }, [currentPage]);

  const getPageTitle = (page: Page): string => {
    const titles: Record<Page, string> = {
      home: 'Pranay Bhalerao - Portfolio',
      about: 'About - Pranay Bhalerao',
      portfolio: 'Portfolio - Pranay Bhalerao',
      blog: 'Blog - Pranay Bhalerao',
      'blog-post': 'Blog Post - Pranay Bhalerao',
      contact: 'Contact - Pranay Bhalerao',
      login: 'Admin Login - Pranay Bhalerao',
      admin: 'Admin Dashboard - Pranay Bhalerao',
    };
    return titles[page];
  };

  const handleNavigate = (page: string, slug?: string) => {
    setCurrentPage(page as Page);
    if (slug) {
      setBlogPostSlug(slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'portfolio':
        return <Portfolio />;
      case 'blog':
        return <Blog onNavigate={handleNavigate} />;
      case 'blog-post':
        return <BlogPost slug={blogPostSlug} onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminDashboard onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
