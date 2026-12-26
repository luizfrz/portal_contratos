import { notFound } from 'next/navigation'

export function parseContractId(text: string): number {
  if (!/^[1-9]\d{0,14}$/.test(text)) notFound()
  return Number(text)
}
