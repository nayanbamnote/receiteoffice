import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('pdf') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Convert file to base64
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');

    // Initialize the model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash"
    });

    // Create the prompt with the PDF content
    const prompt = `Carefully analyze the fuel transaction receipts with the following extraction guidelines:
1. on each page, there are two receipts with the heading "Office Copy" and "Bill Copy". Extract only the receipt with the heading "Bill Copy" of every page.

JSON Output Requirements:
{
  "receipt_no": [integer, required],
  "petrol_ltrs": [null or precise numeric value],
  "diesel_ltrs": [null or precise numeric value],
  "oil_ltrs": [null or precise numeric value],
  "amount_to_my_account": [optional, only if explicitly mentioned]
}
 if any ltrs value is more than 1000, then move that value to the amount_to_my_account field and set the ltrs value to null.  
`;

    // Process with Gemini
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: "application/pdf",
          data: base64
        }
      },
      prompt
    ]);

    const response = result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\[([\s\S]*?)\]/);
    const jsonStr = jsonMatch ? jsonMatch[1] : text;
    
    try {
      const parsedData = JSON.parse(jsonStr);
      return NextResponse.json(parsedData);
    } catch (e) {
      console.error('Failed to parse JSON:', e);
      return NextResponse.json(
        { error: 'Failed to parse response' },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('Error processing PDF:', error);
    return NextResponse.json(
      { error: 'Failed to process PDF' },
      { status: 500 }
    );
  }
} 