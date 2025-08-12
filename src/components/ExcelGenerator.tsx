import * as XLSX from 'xlsx';
import { FuelPrices } from './FuelPriceCard';
import { IncomeEntry } from './IncomeEntryForm';
import { BankEntry } from './BankEntryForm';
import { ReceiptData } from './ReceiptData';

interface ExcelGeneratorProps {
  fuelPrices: FuelPrices;
  incomeEntries: IncomeEntry[];
  bankEntries: BankEntry[];
  receiptData: ReceiptData[] | null;
  remainingMoney: number;
}

export const generateExcel = ({
  fuelPrices,
  incomeEntries,
  bankEntries,
  receiptData,
  remainingMoney
}: ExcelGeneratorProps) => {
  const wb = XLSX.utils.book_new();
  
  // Create worksheet
  const ws = XLSX.utils.aoa_to_sheet([['Earnings vs Expenditures']]);
  
  // Income Section
  XLSX.utils.sheet_add_aoa(ws, [
    ['Source of Income', 'Amount Earned'],
    ...incomeEntries.map(entry => [entry.source, entry.amount]),
    ['Total Earnings', { f: `SUM(B2:B${incomeEntries.length + 1})` }]
  ], { origin: 'A1' });

  // Bank Section
  XLSX.utils.sheet_add_aoa(ws, [
    ['Bank Section'],
    ['Bank Name', 'Transaction Amount'],
    ...bankEntries.map(entry => [entry.bankName, entry.amount]),
    ['Total Bank Transactions', { f: `SUM(E3:E${bankEntries.length + 2})` }]
  ], { origin: 'D1' });

  // Lend Section
  if (receiptData) {
    const lendStartRow = bankEntries.length + 5;
    XLSX.utils.sheet_add_aoa(ws, [
      ['Lend Section'],
      ['Receipt No', 'Petrol (Ltrs)', 'Diesel (Ltrs)', 'Oil (Ltrs)', 'Amount to My Account'],
      ...receiptData.map(receipt => [
        receipt.receipt_no,
        receipt.petrol_ltrs,
        receipt.diesel_ltrs,
        receipt.oil_ltrs,
        receipt.amount_to_my_account
      ])
    ], { origin: `D${lendStartRow}` });

    // Calculate expenditures
    const lastDataRow = lendStartRow + receiptData.length + 1;
    const expenditureRow = lastDataRow + 2;

    // Add expenditure calculations
    XLSX.utils.sheet_add_aoa(ws, [
      ['Total Petrol Expenditure', { f: `SUM(E${lendStartRow + 2}:E${lastDataRow})*${fuelPrices.petrol}` }],
      ['Total Diesel Expenditure', { f: `SUM(F${lendStartRow + 2}:F${lastDataRow})*${fuelPrices.diesel}` }],
      ['Total Oil Expenditure', { f: `SUM(G${lendStartRow + 2}:G${lastDataRow})*${fuelPrices.oil}` }],
      ['Total Lend Expenditure', { f: `E${expenditureRow}+E${expenditureRow + 1}+E${expenditureRow + 2}+SUM(H${lendStartRow + 2}:H${lastDataRow})` }]
    ], { origin: `D${expenditureRow}` });

    // Final calculations
    const finalRow = expenditureRow + 5;
    XLSX.utils.sheet_add_aoa(ws, [
      ['Total Expenditure', { f: `E9+E${expenditureRow + 3}` }],
      ['Remaining Money', remainingMoney],
      ['Balancing Amount', { f: `E${finalRow}+E${finalRow - 1}` }],
      ['Status', { f: `IF(B${incomeEntries.length + 3}=E${finalRow + 1},"Balanced","Not Balanced")` }]
    ], { origin: `D${finalRow}` });
  }

  // Add styles and formatting
  const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
  for (let col = range.s.c; col <= range.e.c; col++) {
    const headerRef = XLSX.utils.encode_cell({ r: 0, c: col });
    if (!ws[headerRef]) continue;
    ws[headerRef].s = { font: { bold: true } };
  }

  // Set column widths
  ws['!cols'] = [
    { wch: 20 }, // Source/Bank Name
    { wch: 15 }, // Amount
    { wch: 5 },  // Spacing
    { wch: 20 }, // Receipt/Categories
    { wch: 15 }, // Values
    { wch: 15 }, // Additional columns
    { wch: 15 },
    { wch: 20 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Earnings vs Expenditures');

  // Generate filename with date
  const dateStr = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `earnings_expenditures_${dateStr}.xlsx`);
}; 