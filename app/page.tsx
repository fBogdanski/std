'use client';

import React, { Suspense, lazy } from 'react';
import AddTicketForm from './components/AddTicketForm';

// Lazy load TicketList with a simulated 2-second delay to demonstrate Suspense
const TicketList = lazy(() =>
  new Promise<{ default: React.ComponentType<any> }>((resolve) => {
    setTimeout(() => {
      resolve(import('./components/TicketList'));
    }, 2000);
  })
);

export default function Home() {
  return (
    <main className="min-h-screen p-8 font-[family-name:var(--font-geist-sans)] max-w-2xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Helpdesk Dashboard</h1>
      </header>
      
      <section className="mb-8">
        <AddTicketForm />
      </section>

      <section>
        <Suspense fallback={<div className="text-center p-4 text-blue-600 font-semibold">Ładowanie zgłoszeń...</div>}>
          <TicketList />
        </Suspense>
      </section>
    </main>
  );
}
