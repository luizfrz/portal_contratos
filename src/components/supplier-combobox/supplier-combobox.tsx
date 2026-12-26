import { useId, useState, type KeyboardEvent } from 'react'
import { CONTROL_CLASS, DROPDOWN_ARROW_CLASS } from '../control-class'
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
  const { typedText, setTypedText, options, isUpToDate, problem } = useSupplierOptions(search)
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
    <div className={DROPDOWN_ARROW_CLASS}>
      <input
        className={`${CONTROL_CLASS} pr-9 text-ellipsis placeholder:text-ink`}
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
      <ul id={listId} className="absolute inset-x-0 top-full z-2 mt-1 max-h-77 overflow-y-auto rounded-control border-[1.5px] border-field-border bg-surface" role="listbox" aria-label="Fornecedores" hidden={!isListVisible}>
        {options.map((option, index) => (
          <li
            key={option.id ?? 'all'}
            id={optionId(index)}
            className="min-h-11 cursor-pointer px-3 py-2.5 hover:bg-preview aria-selected:bg-preview aria-selected:outline-2 aria-selected:-outline-offset-2 aria-selected:outline-action"
            role="option"
            aria-selected={index === activeIndex}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(option.id)}
          >
            {option.name}
          </li>
        ))}
      </ul>
      <div role="status">
        {isOpen && problem && (
          <p className="absolute inset-x-0 top-full z-2 mt-1 rounded-control border-[1.5px] border-field-border bg-surface px-3 py-2.5 text-muted">
            {problem}
          </p>
        )}
      </div>
    </div>
  )
}
