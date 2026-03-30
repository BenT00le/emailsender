import express from 'express'
import dotenv from 'dotenv'
import { Resend } from 'resend'
import React from 'react'
import { render } from '@react-email/render'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

if (!process.env.RESEND_API_KEY) {
  console.warn('Warning: RESEND_API_KEY not set in .env')
}

const resend = new Resend(process.env.RESEND_API_KEY)

// Email template built with React.createElement (no JSX needed in Node)
const EmailTemplate = ({ subject, message }) =>
  React.createElement(
    'html', null,
    React.createElement(
      'body',
      { style: { fontFamily: 'Inter, Arial, sans-serif', backgroundColor: '#f9fafb', padding: '40px 20px' } },
      React.createElement(
        'div',
        { style: { maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '8px', padding: '32px', border: '1px solid #e5e7eb' } },
        React.createElement('h1', { style: { fontSize: '22px', color: '#111827', marginTop: 0 } }, subject || 'Message from website'),
        React.createElement('hr', { style: { borderColor: '#e5e7eb', margin: '16px 0' } }),
        React.createElement('p', { style: { color: '#374151', lineHeight: '1.7', whiteSpace: 'pre-wrap', margin: 0 } }, message)
      )
    )
  )

app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, message } = req.body
    if (!to) return res.status(400).json({ error: 'Missing recipient email' })
    if (!message) return res.status(400).json({ error: 'Missing message body' })

    const html = render(React.createElement(EmailTemplate, { subject, message }))

    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to,
      subject: subject || 'Message from website',
      html,
    })

    return res.json({ ok: true, data })
  } catch (err) {
    console.error('send-email error', err)
    return res.status(500).json({ error: err.message })
  }
})

// Serve static frontend built by Vite (in dev, Vite runs separately via proxy)
app.use(express.static('dist'))

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
