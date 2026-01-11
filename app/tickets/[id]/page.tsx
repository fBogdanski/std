import React from 'react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TicketDetail({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className="min-h-screen p-8 text-center font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-2xl font-bold mb-6">
        Szczegóły zgłoszenia ID: {id}
      </h1>
      
      {/* 
        Note: Since ticket data lives in Client Context, we cannot access it 
        directly in this Server Component without hydration or a client wrapper.
        For this task, we display the ID as requested.
      */}

      <Link
        href="/"
        className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition-colors"
      >
        Wróć
      </Link>
    </div>
  );
}
