const PATHS = {
  bars: 'M4 6h16M4 12h16M4 18h16',
  dashboard: 'M5 20v-8M12 20V4M19 20v-5',
  contracts: 'M6 3h9l4 4v14H6zM10 12h5M10 16h5',
  add: 'M12 5v14M5 12h14',
  edit: 'M4 20h4L19.5 8.5l-4-4L4 16zM13 7l4 4',
  sign: 'M3 20.5h18M4 15.5c3.5-1 6-11.5 8-11.5 2.5 0-3 11.5 0 11.5 2 0 2.5-3.5 4-3.5s.5 3 4 3',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  search: 'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15.8 15.8 21 21',
  person: 'M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 20.5a8 8 0 0 1 16 0',
  key: 'M8 10.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10M11.5 12 20 3.5M15.5 8l3 3',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4',
  moon: 'M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7z',
  exit: 'M14 4H5v16h9M10 12h11M17 8l4 4-4 4',
  warning: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19M12 7v6M12 16.8v.2',
  building: 'M5 21V3h10v18M15 9h4v12M3 21h18M8.5 7.5h3M8.5 11.5h3M8.5 15.5h3',
  package: 'M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9zM3.8 7.7 12 12.2l8.2-4.5M12 12.2v9M7.8 5.2l8.4 4.6',
  money: 'M2.5 6h19v12h-19zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6M6 12h.1M18 12h.1',
  calendar: 'M4 5.5h16V21H4zM4 10.5h16M8 3v4.5M16 3v4.5',
  clip: 'M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.4 3.4 0 0 1 4.8 4.8l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.5-7.5',
  done: 'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19M8 12.2l2.8 2.8L16 9.5',
  eye: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  eyeOff: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 20 20 4',
}

export type IconName = keyof typeof PATHS

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="size-5 shrink-0 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
