import { useEffect, useState } from 'react'

export function useDebouncedValue<Value>(value: Value, delayInMilliseconds: number): Value {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayInMilliseconds)
    return () => clearTimeout(timer)
  }, [value, delayInMilliseconds])

  return debounced
}
