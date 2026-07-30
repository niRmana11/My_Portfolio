import { Outlet } from 'react-router-dom';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#111111] text-white">
      <Outlet />
      <Footer />
    </div>
  );
}
