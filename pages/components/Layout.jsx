import Header from "./Header";
import Footer from "./Footer";
import FloatingSidebar from "./FloatingSidebar";
import SchoolFooter from "./SchoolFooter";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-blue-900 focus:shadow-lg focus:ring-2 focus:ring-amber-400"
      >
        Skip to main content
      </a>
      <Header />
      <FloatingSidebar />
      <main id="main-content" className="flex-grow container mx-auto px-4 py-4 md:py-6">
        {children}
      </main>
      <SchoolFooter />
      <Footer />
    </div>
  );
};

export default Layout;
