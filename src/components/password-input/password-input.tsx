import { useState, type ComponentProps } from 'react'
import { Icon } from '../icon/icon'

type PasswordInputProps = Omit<ComponentProps<'input'>, 'type'> & { startsVisible?: boolean }

export function PasswordInput({ startsVisible = false, className, ...attributes }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(startsVisible)
  return (
    <div className="relative">
      <input
        {...attributes}
        // Edge draws its own eye, which would sit beside this one.
        className={`${className} pr-12 [&::-ms-reveal]:hidden`}
        type={isVisible ? 'text' : 'password'}
        autoCapitalize="none"
        spellCheck={false}
      />
      <button
        type="button"
        className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-control text-action focus-visible:outline-offset-[-1.5px]"
        aria-label={isVisible ? 'Ocultar senha' : 'Mostrar senha'}
        onClick={() => setIsVisible(!isVisible)}
      >
        <Icon name={isVisible ? 'eyeOff' : 'eye'} />
      </button>
    </div>
  )
}
