// pages/api/subscribe.ts
import { google } from 'googleapis';
import type { NextApiRequest, NextApiResponse } from 'next';

type SheetForm = {
  name: string
  email: string
  phone: string
  goal: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).send({ message: 'Only POST requests are allowed' });
  }

  const body = req.body as SheetForm;

  try {
    // 1. Autenticação
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: [
        'https://www.googleapis.com/auth/drive',
        'https://www.googleapis.com/auth/drive.file',
        'https://www.googleapis.com/auth/spreadsheets',
      ],
    });

    // 2. Instância do Google Sheets
    const sheets = google.sheets({
      auth,
      version: 'v4',
    });

    // 3. Envio dos dados para a Planilha
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Página1!A1:E1', // A planilha que será usada, pode ser 'Página1' por exemplo
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          new Date().toLocaleString('pt-BR'), 
          body.name, 
          body.email, 
          body.phone, 
          body.goal
        ]],
      },
    });

    return res.status(200).json({ data: response.data });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ message: 'Something went wrong' });
  }
}