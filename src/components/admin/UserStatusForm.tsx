'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Alert } from '@/components/ui/alert'

interface UserStatusFormProps {
  userId: string
  currentStatus: string
  onSubmit: (status: string, reason?: string) => Promise<void>
}

export function UserStatusForm({ userId, currentStatus, onSubmit }: UserStatusFormProps) {
  const [status, setStatus] = useState(currentStatus)
  const [reason, setReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const statusOptions = [
    { value: 'registered', label: 'Registered' },
    { value: 'verified', label: 'Verified' },
    { value: 'premium', label: 'Premium' },
    { value: 'suspended', label: 'Suspended' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setIsLoading(true)

    try {
      await onSubmit(status, reason)
      setSuccess('User status updated successfully')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <Alert variant="error">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Investor Status</label>
        <Select
          value={status}
          onValueChange={(value) => setStatus(value)}
        >
          {statusOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </Select>
      </div>

      {status === 'suspended' && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Suspension Reason</label>
          <Input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason for suspension"
          />
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button type="submit" isLoading={isLoading}>
          Update Status
        </Button>
      </div>
    </form>
  )
}