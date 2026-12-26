import { Button } from '../button/button'
import { Icon, type IconName } from '../icon/icon'

type RecordItemProps = { icon: IconName; name: string; detail: string; onEdit: () => void; onResetPassword?: () => void; onDelete?: () => void }

export function RecordItem({ icon, name, detail, onEdit, onResetPassword, onDelete }: RecordItemProps) {
  return (
    <li className="flex items-center gap-3 border-b border-divider py-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-control bg-preview text-action">
        <Icon name={icon} />
      </span>
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted">{detail}</p>
      </div>
      <div className="flex shrink-0">
        <Button variant="icon" aria-label={`Editar ${name}`} title="Editar" onClick={onEdit}>
          <Icon name="edit" />
        </Button>
        {onResetPassword && (
          <Button variant="icon" aria-label={`Criar nova senha para ${name}`} title="Criar nova senha" onClick={onResetPassword}>
            <Icon name="key" />
          </Button>
        )}
        {onDelete && (
          <Button variant="icon" aria-label={`Apagar ${name}`} title="Apagar" onClick={onDelete}>
            <Icon name="trash" />
          </Button>
        )}
      </div>
    </li>
  )
}
