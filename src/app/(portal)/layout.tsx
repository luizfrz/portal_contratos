import { SessionGate } from '@/screens/session-gate/session-gate'

export default function PortalLayout({ children }: LayoutProps<'/'>) {
  return <SessionGate>{children}</SessionGate>
}
