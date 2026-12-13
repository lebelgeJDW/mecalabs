import { parts, type PartId } from './catalog'
import type { Mode } from '../../domain/engines'
import { labelLayout } from '../core/labels'
const priorities: Record<Mode, PartId[]> = {
  exploded: [
    'slide',
    'float',
    'banjo',
    'screen',
    'sleeve',
    'choke',
    'lid',
    'bowl',
    'needle',
    'jet',
    'cap',
    'starter',
    'idle',
    'throttle',
  ],
  full: ['body', 'banjo', 'bowl', 'sleeve', 'cap', 'throttle', 'starter', 'lid', 'clampNut'],
  cut: ['slide', 'jet', 'float', 'body', 'sleeve', 'choke', 'slideSpring', 'bowl', 'screen'],
}
export const labels = labelLayout<PartId>(parts, priorities)
