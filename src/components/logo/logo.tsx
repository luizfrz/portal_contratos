import Image from 'next/image'

export function Logo() {
  return <Image className="flex-none" src="/logo.png" alt="" width={44} height={44} unoptimized />
}
