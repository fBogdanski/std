'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define types for TypeScript - this is implied by project type but not strictly asked for, 
// but helps correctness.
interface Ticket {
  id: string | number;
  content: string;
}

interface TicketContextType {
  tickets: Ticket[];
  addTicket: (content: string) => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const addTicket = (content: string) => {
    const newTicket = {
      id: Date.now(), // timestamp ID
      content: content,
    };
    setTickets((prev) => [...prev, newTicket]);
  };

  return (
    <TicketContext.Provider value={{ tickets, addTicket }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};
