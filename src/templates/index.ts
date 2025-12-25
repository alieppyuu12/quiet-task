import { TASK_TEMPLATE, PROJECT_TEMPLATE } from '../hooks/usePages'
import type { PageTemplate } from '../hooks/usePages'

export type TemplateItem = {
  id: string
  name: string
  description: string
  template: PageTemplate
}

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'task',
    name: 'Task',
    description: 'Simple task with todo',
    template: TASK_TEMPLATE,
  },
  {
    id: 'project',
    name: 'Project',
    description: 'Project with overview & tasks',
    template: PROJECT_TEMPLATE,
  },
]
