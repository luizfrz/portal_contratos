import { useEffect, useRef, useState } from 'react'

const SEARCH_DELAY = 250

export function useSearchText(query: string, onSearch: (query: string) => void) {
  const [text, setText] = useState(query)
  const [knownQuery, setKnownQuery] = useState(query)
  const [sentQuery, setSentQuery] = useState(query)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  if (query !== knownQuery) {
    setKnownQuery(query)
    if (query !== sentQuery) setText(query)
  }

  const latestSearch = useRef(onSearch)
  useEffect(() => {
    latestSearch.current = onSearch
  }, [onSearch])
  useEffect(() => () => clearTimeout(timer.current), [])

  function changeText(next: string) {
    setText(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setSentQuery(next.trim())
      latestSearch.current(next.trim())
    }, SEARCH_DELAY)
  }

  return { text, changeText }
}
