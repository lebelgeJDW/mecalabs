import type { Ref } from 'vue'
import type { Mode } from './engines'
import type { Point } from '../simulation/core/labels'

export interface Part<Group extends string> {
  group: Group
  mark: string
  title: string
  description: string
  code: string
}

export interface AssemblyDesk<Id extends string, Group extends string> {
  state: {
    mode: Mode
    group: Group | ''
    selected: Id
    query: string
    removed: Set<Id>
    isolated: Id | null
    marks: boolean
  }
  visible: Ref<Id[]>
  results: Ref<Id[]>
  selected: Ref<Part<Group>>
  hovered: Ref<Id | null>
  gone: Ref<boolean>
  reveal: Ref<number>
  recenter: Ref<number>
  select: (key: Id, scene: boolean) => void
  inspect: (key: Id) => void
  toggle: (key: Id) => void
  isolate: () => void
  restore: () => void
  setGroup: (group: Group | '') => void
}
export interface Label<Id extends string> extends Point {
  key: Id
  label: string
  active: boolean
  mark: string
  top: number
  path: string
  right: boolean
  compact: boolean
}
export interface Viewport {
  pick: (x: number, y: number) => string | null
  zoom: (scale: number) => void
}
