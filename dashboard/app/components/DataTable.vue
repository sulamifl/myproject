<script lang="ts">
import { z } from "zod"

export const schema = z.object({
  id: z.number(),
  topic: z.string(),
  status: z.string(),
  date: z.string(),
  score: z.number(),
})
</script>

<script setup lang="ts">
import { cn } from "@/lib/utils"
import type {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
} from "@tanstack/vue-table"
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconDotsVertical,
  IconPlus,
} from "@tabler/icons-vue"
import {
  FlexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from "@tanstack/vue-table"
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

const props = defineProps<{
  data: TableData[]
}>()

defineEmits(['select-topic'])

interface TableData {
  id: number
  topic: string
  status: string
  date: string
  score: number
}

const sorting = ref<SortingState>([])
const columnFilters = ref<ColumnFiltersState>([])
const columnVisibility = ref<VisibilityState>({})
const rowSelection = ref({})

const columns: ColumnDef<TableData>[] = [
  {
    accessorKey: "topic",
    header: "Название темы",
    cell: ({ row }) => h("div", { class: "font-semibold text-white" }, String(row.getValue("topic"))),
  },
  {
    accessorKey: "status",
    header: "Статус",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      let badgeClass = "bg-white/5 text-gray-400"
      if (status === "Completed") badgeClass = "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
      if (status === "In Progress") badgeClass = "bg-amber-500/10 text-amber-500 border-amber-500/20"
      
      return h(Badge, { class: badgeClass }, () => status)
    },
  },
  {
    accessorKey: "date",
    header: "Дата",
    cell: ({ row }) => h("div", { class: "text-gray-400 font-mono text-xs" }, String(row.getValue("date"))),
  },
  {
    accessorKey: "score",
    header: "Баллы",
    cell: ({ row }) => {
      const score = row.getValue("score") as number
      return h("div", { class: "flex items-center gap-3 w-[200px]" }, [
        h("div", { class: "flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden" }, [
           h("div", { 
             class: "h-full bg-dark-blue-500 rounded-full transition-all duration-700", 
             style: { width: `${score}%` } 
           })
        ]),
        h("span", { class: "text-[10px] font-mono text-gray-400 w-8" }, `${score}%`)
      ])
    },
  },
  {
    id: "actions",
    cell: () => h(DropdownMenu, {}, {
      default: () => [
        h(DropdownMenuTrigger, { asChild: true }, {
          default: () => h(Button, {
            variant: "ghost",
            class: "h-8 w-8 p-0 text-gray-500 hover:text-white",
          }, {
            default: () => [
              h("span", { class: "sr-only" }, "Open menu"),
              h(IconDotsVertical, { class: "h-4 w-4" }),
            ],
          }),
        }),
        h(DropdownMenuContent, { align: "end", class: "bg-black border-white/10 text-white" }, {
          default: () => [
            h(DropdownMenuItem, { class: "focus:bg-white/10" }, () => "Начать тест"),
            h(DropdownMenuItem, { class: "focus:bg-white/10" }, () => "Материалы"),
            h(DropdownMenuSeparator, { class: "bg-white/10" }),
            h(DropdownMenuItem, { class: "focus:bg-white/10 text-destructive" }, () => "Скрыть"),
          ],
        }),
      ],
    }),
  },
]

const table = useVueTable({
  get data() {
    return props.data
  },
  columns,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  onSortingChange: (updaterOrValue) => {
    sorting.value = typeof updaterOrValue === "function"
      ? updaterOrValue(sorting.value)
      : updaterOrValue
  },
  onColumnFiltersChange: (updaterOrValue) => {
    columnFilters.value = typeof updaterOrValue === "function"
      ? updaterOrValue(columnFilters.value)
      : updaterOrValue
  },
  onColumnVisibilityChange: (updaterOrValue) => {
    columnVisibility.value = typeof updaterOrValue === "function"
      ? updaterOrValue(columnVisibility.value)
      : updaterOrValue
  },
  onRowSelectionChange: (updaterOrValue) => {
    rowSelection.value = typeof updaterOrValue === "function"
      ? updaterOrValue(rowSelection.value)
      : updaterOrValue
  },
  state: {
    get sorting() { return sorting.value },
    get columnFilters() { return columnFilters.value },
    get columnVisibility() { return columnVisibility.value },
    get rowSelection() { return rowSelection.value },
  },
})
</script>

<template>
  <Tabs
    default-value="math"
    class="w-full flex-col justify-start gap-6"
  >
    <div class="flex items-center justify-between px-4 lg:px-6 border-b border-white/5 pb-4 pt-6">
      <TabsList class="bg-white/5 border-white/10">
        <TabsTrigger value="math">
          Все темы
        </TabsTrigger>
        <TabsTrigger value="active">
          В процессе
        </TabsTrigger>
        <TabsTrigger value="completed">
          Завершено
        </TabsTrigger>
      </TabsList>
      <div class="flex items-center gap-2">
        <Button variant="outline" size="sm" class="bg-white/5 border-white/10 text-white hover:bg-white/10">
          <IconPlus class="w-4 h-4 mr-2" />
          Добавить тему
        </Button>
      </div>
    </div>
    <TabsContent
      value="math"
      class="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6 pt-4"
    >
      <div class="overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <Table>
          <TableHeader class="bg-white/5">
            <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id" class="hover:bg-transparent border-white/10">
              <TableHead v-for="(header, idx) in headerGroup.headers" :key="header.id" :col-span="header.colSpan" :class="cn('text-gray-400 font-bold uppercase text-[10px] tracking-wider py-4', idx === 0 && 'pl-8')">
                <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header" :props="header.getContext()" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <template v-if="table.getRowModel().rows.length">
              <TableRow 
                v-for="row in table.getRowModel().rows" 
                :key="row.id" 
                class="hover:bg-white/5 border-white/10 transition-colors cursor-pointer"
                @click="$emit('select-topic', row.original)"
               >
                <TableCell v-for="(cell, idx) in row.getVisibleCells()" :key="cell.id" :class="cn('py-4', idx === 0 && 'pl-8')">
                   <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                </TableCell>
              </TableRow>
            </template>
            <TableRow v-else>
              <TableCell
                :col-span="columns.length"
                class="h-24 text-center text-gray-500"
              >
                Нет доступных тем.
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      <div class="flex items-center justify-between px-2 pt-4 border-t border-white/5">
        <div class="flex items-center gap-2 text-sm text-gray-500 font-medium">
             Показано {{ table.getRowModel().rows.length }} тем
        </div>
        <div class="flex items-center gap-2">
          <Button
            variant="outline"
            class="size-8 bg-white/5 border-white/10 text-white"
            size="icon"
            :disabled="!table.getCanPreviousPage()"
            @click="table.previousPage()"
          >
            <IconChevronLeft class="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            class="size-8 bg-white/5 border-white/10 text-white"
            size="icon"
            :disabled="!table.getCanNextPage()"
            @click="table.nextPage()"
          >
            <IconChevronRight class="w-4 h-4" />
          </Button>
        </div>
      </div>
    </TabsContent>
  </Tabs>
</template>
