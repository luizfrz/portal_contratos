import { useId, useState, type KeyboardEvent } from 'react'
import styles from './supplier-combobox.module.css'
import { ALL_SUPPLIERS, useSupplierOptions, type SearchSuppliers } from './use-supplier-options'

type SupplierComboboxProps = {
  selectedName: string
  onSelect: (supplierId: number | undefined) => void
  search: SearchSuppliers
}

export function SupplierCombobox({ selectedName, onSelect, search }: SupplierComboboxProps) {
  const listId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const { typedText, setTypedText, options, isUpToDate, hasNoMatch } = useSupplierOptions(search)
  const isListVisible = isOpen && options.length > 0
  const optionId = (index: number) => `${listId}-${index}`

  function open() {
    setIsOpen(true)
    setActiveIndex(0)
  }
  function close() {
    setIsOpen(false)
    setTypedText(null)
  }
  function choose(supplierId: number | undefined) {
    onSelect(supplierId)
    close()
  }
  function chooseActive() {
    const option = options[activeIndex]
    if (option && isUpToDate) choose(option.id)
  }
  function moveBy(step: number) {
    if (!isListVisible) return open()
    const next = (activeIndex + step + options.length) % options.length
    setActiveIndex(next)
    document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' })
  }
  function handleKeyDown(event: KeyboardEvent) {
    const actions: Record<string, () => void> = {
      ArrowDown: () => moveBy(1),
      ArrowUp: () => moveBy(-1),
      ...(isOpen && { Enter: chooseActive, Escape: close }),
    }
    if (!(event.key in actions)) return
    event.preventDefault()
    actions[event.key]()
  }

  return (
    <div className={styles.combobox}>
      <input
        className={styles.input}
        role="combobox"
        aria-label="Fornecedor"
        aria-autocomplete="list"
        aria-expanded={isListVisible}
        aria-controls={listId}
        aria-activedescendant={isListVisible ? optionId(activeIndex) : undefined}
        autoComplete="off"
        placeholder={ALL_SUPPLIERS}
        value={typedText ?? selectedName}
        onClick={open}
        onChange={(event) => {
          setTypedText(event.target.value)
          open()
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => (typedText === '' ? choose(undefined) : close())}
      />
      <ul id={listId} className={styles.list} role="listbox" aria-label="Fornecedores" hidden={!isListVisible}>
        {options.map((option, index) => (
          <li
            key={option.id ?? 'all'}
            id={optionId(index)}
            className={styles.option}
            role="option"
            aria-selected={index === activeIndex}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(option.id)}
          >
            {option.name}
          </li>
        ))}
      </ul>
      <div role="status">{isOpen && hasNoMatch && <p className={styles.empty}>Nenhum fornecedor encontrado.</p>}</div>
    </div>
  )
}
