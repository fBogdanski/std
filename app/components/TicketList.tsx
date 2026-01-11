'use client';

import React from 'react';
import Link from 'next/link';
import { useTickets } from './TicketContext';

const TicketList = () => {
  const { tickets } = useTickets();

  if (tickets.length === 0) {
    return <p className="text-gray-500">Brak zgłoszeń.</p>;
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4">Lista zgłoszeń</h3>
      <ul className="space-y-3">
        {tickets.map((ticket) => (
          <li key={ticket.id} className="p-4 border rounded shadow-sm bg-white text-black">
            <div className="flex justify-between items-center">
              <span>{ticket.content}</span>
              <Link
                href={`/tickets/${ticket.id}`}
                className="text-blue-500 hover:underline text-sm"
              >
                Szczegóły
              </Link>
            </div>
            <div className="text-xs text-gray-400 mt-1">ID: {ticket.id}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TicketList;
