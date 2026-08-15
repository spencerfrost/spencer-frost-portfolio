<template>
  <dl class="border-t border-surface0 font-mono text-sm">
    <div
      v-for="row in rows"
      :key="row.label"
      class="flex flex-col gap-1 border-b border-surface0 py-3 sm:flex-row sm:gap-6"
    >
      <dt
        class="flex-shrink-0 text-[11px] uppercase tracking-[0.16em] text-subtext0 sm:w-24 sm:pt-0.5"
      >
        {{ row.label }}
      </dt>
      <dd class="flex-1 text-text">
        <template v-if="row.label === 'Stack'">
          <span class="flex flex-wrap gap-x-2 gap-y-1">
            <span v-for="(item, i) in row.items" :key="item" class="text-text">
              {{ item
              }}<span
                v-if="i < row.items!.length - 1"
                class="ml-2 text-project"
                aria-hidden="true"
                >·</span
              >
            </span>
          </span>
        </template>
        <template v-else>{{ row.value }}</template>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProjectData } from '@/composables/useProjects'

const props = defineProps<{
  project: ProjectData
}>()

interface SpecRow {
  label: string
  value?: string
  items?: string[]
}

const rows = computed<SpecRow[]>(() => {
  const p = props.project
  const out: SpecRow[] = []

  if (p.role?.length) out.push({ label: 'Role', value: p.role.join(', ') })
  if (p.year) out.push({ label: 'Year', value: p.year })
  if (p.tech?.length) out.push({ label: 'Stack', items: p.tech })

  const status = [p.opensource ? 'Open source' : null, p.kind ?? null].filter(
    Boolean
  ) as string[]
  if (status.length) out.push({ label: 'Status', value: status.join(' · ') })

  return out
})
</script>
