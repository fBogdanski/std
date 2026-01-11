'use client';

import React, { FormEvent } from 'react';
import { useInput } from '../hooks/useInput';
import { useTickets } from './TicketContext';

const AddTicketForm = () => {
  // Use custom hook for input
  const contentInput = useInput('');
  const { addTicket } = useTickets();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!contentInput.value.trim()) {
      alert('Treść zgłoszenia nie może być pusta.');
      return;
    }

    addTicket(contentInput.value);
    contentInput.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-lg shadow-sm mb-4">
      <h2 className="text-xl font-bold mb-2">Dodaj nowe zgłoszenie</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="font-medium">
          Treść:
        </label>
        <input
          id="content"
          type="text"
          value={contentInput.value}
          onChange={contentInput.onChange}
          className="border p-2 rounded text-white bg-zinc-800"
          placeholder="Opisz problem..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
        >
          Wyślij
        </button>
      </div>
    </form>
  );
};

export default AddTicketForm;
