import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { Input } from './components/ui/Input'
import { Button } from './components/ui/Button'
import { Label } from './components/ui/Label'
import { Textarea } from './components/ui/Textarea'

export default function App() {
  const [to, setTo] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const res = await axios.post('/api/send-email', payload)
      return res.data
    },
    onSuccess: () => {
      setStatus({ type: 'success', text: 'Email sent successfully!' })
      setTo('')
      setSubject('')
      setMessage('')
    },
    onError: (err) => {
      setStatus({ type: 'error', text: err?.response?.data?.error || err.message })
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus(null)
    mutation.mutate({ to, subject, message })
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Send an email</h1>
        <p className="text-sm text-gray-500 mb-6">Powered by Resend + React Email</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="to">Recipient</Label>
            <Input
              id="to"
              type="email"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="recipient@example.com"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Hello from my app"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here…"
              rows={6}
              required
            />
          </div>

          {status && (
            <div className={`p-3 rounded-md text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {status.text}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Sending…' : 'Send email'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => { setTo(''); setSubject(''); setMessage(''); setStatus(null) }}
            >
              Clear
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
