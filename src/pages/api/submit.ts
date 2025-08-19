import { NextApiRequest, NextApiResponse } from 'next'
import { addToGoogleSheet, addToCRM } from '../../lib/api'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { name, email, whatsapp } = req.body
    
    // Salva em múltiplos lugares (paralelamente)
    await Promise.all([
      addToGoogleSheet({ name, email, whatsapp }),
      addToCRM({ name, email, whatsapp }),
    ])

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Error saving lead:', error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}