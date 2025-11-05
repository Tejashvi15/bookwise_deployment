import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../common/Header.js';

export default function MainLayout() {
  return (
    <div className="min-h-screen w-full bg-primary">
      <Header />
      <main>
        {/* Child routes from App.js are rendered here */}
        <Outlet />
      </main>
    </div>
  );
}