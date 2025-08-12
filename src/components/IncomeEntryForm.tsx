import React, { useState } from 'react';

export interface IncomeEntry {
  source: string;
  amount: number;
}

interface IncomeEntryFormProps {
  entries: IncomeEntry[];
  setEntries: React.Dispatch<React.SetStateAction<IncomeEntry[]>>;
}

const IncomeEntryForm: React.FC<IncomeEntryFormProps> = ({ entries, setEntries }) => {
  const [newSource, setNewSource] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSource && newAmount) {
      setEntries([...entries, {
        source: newSource,
        amount: parseFloat(newAmount)
      }]);
      setNewSource('');
      setNewAmount('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-4">Income Entries</h2>
      
      <form onSubmit={handleAddEntry} className="mb-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <input
              type="text"
              value={newSource}
              onChange={(e) => setNewSource(e.target.value)}
              placeholder="Source of Income"
              className="w-full p-2 border rounded-md"
              required
            />
          </div>
          <div className="flex-1">
            <input
              type="number"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              placeholder="Amount Earned"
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
              <th className="px-4 py-2 text-left">Source of Income</th>
              <th className="px-4 py-2 text-left">Amount Earned</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">{entry.source}</td>
                <td className="px-4 py-2">₹{entry.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IncomeEntryForm; 