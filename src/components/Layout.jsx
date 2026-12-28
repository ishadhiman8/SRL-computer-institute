import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContactActions from './FloatingContactActions';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102347] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingContactActions />
    </div>
  );
}
