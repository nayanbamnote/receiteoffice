'use client';

import { useState } from "react";

// Types for our response data
export type ReceiptData = {
  receipt_no: number;
  amount_to_my_account: string | null;
  petrol_ltrs: number | null;
  diesel_ltrs: number | null;
  oil_ltrs: number | string | null;
};

interface ReceiptDataProps {
  onResults: (data: ReceiptData[] | null) => void;
}

export default function ReceiptData({ onResults }: ReceiptDataProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('pdf', file);

      const response = await fetch('/api/process-pdf', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process PDF');
      }

      const data = await response.json();
      onResults(data);
      console.log('Processed Results:', data);
    } catch (error) {
      console.error('Error processing PDF:', error);
      onResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">PDF Receipt Processor</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="pdf" className="block mb-2">
            Upload PDF
          </label>
          <input
            type="file"
            id="pdf"
            accept=".pdf"
            onChange={handleFileChange}
            className="border p-2 w-full"
          />
        </div>
        <button
          type="submit"
          disabled={!file || loading}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
        >
          {loading ? 'Processing...' : 'Process PDF'}
        </button>
      </form>
    </div>
  );
}