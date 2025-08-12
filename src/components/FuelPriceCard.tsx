import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export interface FuelPrices {
  petrol: number;
  diesel: number;
  oil: number;
}

interface FuelPriceCardProps {
  prices: FuelPrices;
  setPrices: React.Dispatch<React.SetStateAction<FuelPrices>>;
}

const FuelPriceCard: React.FC<FuelPriceCardProps> = ({ prices, setPrices }) => {
  const handlePriceChange = (type: keyof FuelPrices) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrices(prev => ({
      ...prev,
      [type]: parseFloat(e.target.value) || 0
    }));
  };

  return (
    <div className="container mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Daily Fuel Rate Entry</h1>
          <p className="text-gray-600">Enter today's fuel rates to generate your Excel report</p>
        </div>

        {/* Main Content */}
        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardHeader className="border-b">
            <CardTitle>Enter Today's Fuel Rates</CardTitle>
            <CardDescription>
              Please input the current prices for different fuel types in Indian Rupees (₹)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="space-y-2">
              <Label htmlFor="petrol" className="text-base">
                Price of Petrol (per liter)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                <Input
                  id="petrol"
                  value={prices.petrol || ''}
                  onChange={handlePriceChange('petrol')}
                  placeholder="Enter price in INR"
                  type="number"
                  step="0.01"
                  className="pl-7"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="diesel" className="text-base">
                Price of Diesel (per liter)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                <Input
                  id="diesel"
                  value={prices.diesel || ''}
                  onChange={handlePriceChange('diesel')}
                  placeholder="Enter price in INR"
                  type="number"
                  step="0.01"
                  className="pl-7"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="oil" className="text-base">
                Price of Oil (per liter)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span>
                <Input
                  id="oil"
                  value={prices.oil || ''}
                  onChange={handlePriceChange('oil')}
                  placeholder="Enter price in INR"
                  type="number"
                  step="0.01"
                  className="pl-7"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-6 text-sm text-gray-500">
          <p>All prices should be entered in Indian Rupees (₹)</p>
          <p>Use decimal points for precise values (e.g., ₹102.50)</p>
        </div>
      </div>
  )
}

export default FuelPriceCard