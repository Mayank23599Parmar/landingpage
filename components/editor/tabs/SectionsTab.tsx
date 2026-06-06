"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useEditorStore } from "@/lib/store/editorStore";
import { SortableSection } from "../SortableSection";

export function SectionsTab() {
  const sections = useEditorStore((s) => s.pageData?.sections ?? []);
  const reorderSections = useEditorStore((s) => s.reorderSections);
  const toggleSectionVisibility = useEditorStore((s) => s.toggleSectionVisibility);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const sorted = [...sections].sort((a, b) => a.order - b.order);
    const oldIndex = sorted.findIndex((s) => s.id === active.id);
    const newIndex = sorted.findIndex((s) => s.id === over.id);

    const reordered = [...sorted];
    const [moved] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, moved);

    reorderSections(reordered.map((s, i) => ({ ...s, order: i + 1 })));
  };

  const sorted = [...sections].sort((a, b) => a.order - b.order);
  const visibleCount = sorted.filter((s) => s.visible).length;

  return (
    <div className="space-y-4">
      {/* Info bar */}
      <div className="flex items-center justify-between rounded-xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] px-3 py-2.5">
        <p className="text-xs text-[var(--app-text-muted)]">
          Drag to reorder • toggle visibility
        </p>
        <p className="text-xs font-semibold text-[var(--app-accent-text)]">
          {visibleCount}/{sorted.length} visible
        </p>
      </div>

      {/* Sortable list */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sorted.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {sorted.map((section) => (
              <SortableSection
                key={section.id}
                section={section}
                onToggle={() => toggleSectionVisibility(section.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
