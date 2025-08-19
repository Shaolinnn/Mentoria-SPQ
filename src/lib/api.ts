export async function addToGoogleSheet(data: { name: string; email: string; whatsapp: string }) {
  const response = await fetch(process.env.GOOGLE_SHEETS_WEBHOOK!, {
    method: 'POST',
    body: JSON.stringify({
      ...data,
      timestamp: new Date().toISOString(),
    }),
  })
  return response.json()
}

export async function addToCRM(data: { name: string; email: string; whatsapp: string }) {
  // Exemplo para HubSpot
  const response = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        firstname: data.name.split(' ')[0],
        lastname: data.name.split(' ').slice(1).join(' '),
        email: data.email,
        phone: data.whatsapp,
        lead_source: 'Mentoria DAQ - Lista de Espera',
      },
    }),
  })
  return response.json()
}