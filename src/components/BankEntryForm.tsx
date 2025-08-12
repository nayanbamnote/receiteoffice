"use client"

import React, { useState } from 'react'

export interface BankEntry {
  bankName: string;
  amount: number;
}

interface BankEntryFormProps {
  entries: BankEntry[];
  setEntries: React.Dispatch<React.SetStateAction<BankEntry[]>>;
}

const BankEntryForm: React.FC<BankEntryFormProps> = ({ entries, setEntries }) => {
  const [bankName, setBankName] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bankName && amount) {
      setEntries([...entries, {
        bankName,
        amount: parseFloat(amount),
      }]);
      setBankName('');
      setAmount('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-4">Bank Entries</h2>
      
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="Bank Name"
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="flex-1">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount"
              className="w-full p-2 border rounded-md"
              required
              step="0.01"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Add Entry
          </button>
        </div>
      </form>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Bank Name</th>
              <th className="px-4 py-2 text-left">Amount</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">{entry.bankName}</td>
                <td className="px-4 py-2">₹{entry.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BankEntryForm; 