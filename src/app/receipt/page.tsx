"use client"

import FuelPriceCard, { FuelPrices } from '@/components/FuelPriceCard'
import IncomeEntryForm, { IncomeEntry } from '@/components/IncomeEntryForm'
import React, { useState, useMemo } from 'react'
import BankEntryForm, { BankEntry } from '@/components/BankEntryForm'
import ReceiptData, { ReceiptData as ReceiptDataType } from '@/components/ReceiptData'
import { generateExcel } from '@/components/ExcelGenerator'

const ReceiptPage = () => {
  const [fuelPrices, setFuelPrices] = useState<FuelPrices>({
    petrol: 0,
    diesel: 0,
    oil: 0
  });
  const [incomeEntries, setIncomeEntries] = useState<IncomeEntry[]>([]);
  const [bankEntries, setBankEntries] = useState<BankEntry[]>([]);
  const [remainingMoney, setRemainingMoney] = useState<number>(0);
  const [receiptResults, setReceiptResults] = useState<ReceiptDataType[] | null>(null);

  // Validate if all required data is present
  const canGenerateExcel = useMemo(() => {
    const hasFuelPrices = fuelPrices.petrol > 0 && fuelPrices.diesel > 0 && fuelPrices.oil > 0;
    const hasIncomeEntries = incomeEntries.length > 0;
    const hasBankEntries = bankEntries.length > 0;
    const hasReceiptData = receiptResults !== null && receiptResults.length > 0;
    const hasRemainingMoney = remainingMoney !== undefined;

    return hasFuelPrices && hasIncomeEntries && hasBankEntries && hasReceiptData && hasRemainingMoney;
  }, [fuelPrices, incomeEntries, bankEntries, receiptResults, remainingMoney]);

  const handleGenerateExcel = () => {
    if (!canGenerateExcel) {
      alert('Please fill in all required information before generating the Excel report');
      return;
    }

    generateExcel({
      fuelPrices,
      incomeEntries,
      bankEntries,
      receiptData: receiptResults,
      remainingMoney
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-6">
      <FuelPriceCard prices={fuelPrices} setPrices={setFuelPrices} />
      
      <div className="mt-8 max-w-2xl mx-auto space-y-8">
        <IncomeEntryForm entries={incomeEntries} setEntries={setIncomeEntries} />
        <BankEntryForm entries={bankEntries} setEntries={setBankEntries} />
        
        <div className="bg-white rounded-lg shadow p-6">
          <label className="block mb-2 font-semibold">Remaining Money</label>
          <input
            type="number"
            value={remainingMoney || ''}
            onChange={(e) => setRemainingMoney(parseFloat(e.target.value) || 0)}
            className="w-full p-2 border rounded-md"
            step="0.01"
            placeholder="Enter remaining money amount"
          />
        </div>

        <ReceiptData onResults={setReceiptResults} />

        <button
          onClick={handleGenerateExcel}
          disabled={!canGenerateExcel}
          className={`w-full px-4 py-3 rounded-md font-semibold text-white transition-colors duration-200 
            ${canGenerateExcel 
              ? 'bg-green-500 hover:bg-green-600' 
              : 'bg-gray-300 cursor-not-allowed'}`}
        >
          {canGenerateExcel 
            ? 'Generate Excel Report' 
            : 'Please Fill All Required Information'}
        </button>
      </div>
    </main>
  )
}

export default ReceiptPage