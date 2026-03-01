"use client";

import { useState, useCallback, useRef, useEffect } from "react";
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
  arrayMove,
} from "@dnd-kit/sortable";
import { v4 as uuidv4 } from "uuid";
import { Experience } from "@/types/experience";
import ExperienceCard from "./ExperienceCard";

interface ExperienceSectionProps {
  candidateId: string;
  initialExperiences?: Experience[];
}

const DEBOUNCE_MS = 1000;

function PlusIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 4v16m8-8H4"
      />
    </svg>
  );
}

function createBlankExperience(
  candidateId: string,
  sortOrder: number
): Experience {
  return {
    id: uuidv4(),
    candidate_id: candidateId,
    role_title: "",
    family_description: "",
    duration: "",
    responsibilities: [],
    achievements: [],
    sort_order: sortOrder,
    created_at: new Date().toISOString(),
  };
}

export default function ExperienceSection({
  candidateId,
  initialExperiences = [],
}: ExperienceSectionProps) {
  const [experiences, setExperiences] =
    useState<Experience[]>(initialExperiences);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debounceTimers = useRef<Map<string, NodeJS.Timeout>>(new Map());
  const pendingNewIds = useRef<Set<string>>(new Set());

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Cleanup timers on unmount
  useEffect(() => {
    const timers = debounceTimers.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const saveExperience = useCallback(
    async (exp: Experience) => {
      setSaving(true);
      setError(null);
      try {
        if (pendingNewIds.current.has(exp.id)) {
          // Create new experience on server
          const res = await fetch("/api/experiences", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              candidate_id: exp.candidate_id,
              role_title: exp.role_title,
              family_description: exp.family_description,
              duration: exp.duration,
              responsibilities: exp.responsibilities,
              achievements: exp.achievements,
              sort_order: exp.sort_order,
            }),
          });
          if (!res.ok) throw new Error("Failed to save experience");
          const saved = await res.json();
          pendingNewIds.current.delete(exp.id);
          // Update local state with server-assigned ID
          setExperiences((prev) =>
            prev.map((e) => (e.id === exp.id ? { ...e, id: saved.id } : e))
          );
        } else {
          // Update existing experience
          const res = await fetch(`/api/experiences/${exp.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              role_title: exp.role_title,
              family_description: exp.family_description,
              duration: exp.duration,
              responsibilities: exp.responsibilities,
              achievements: exp.achievements,
              sort_order: exp.sort_order,
            }),
          });
          if (!res.ok) throw new Error("Failed to update experience");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      } finally {
        setSaving(false);
      }
    },
    []
  );

  const debouncedSave = useCallback(
    (exp: Experience) => {
      const existing = debounceTimers.current.get(exp.id);
      if (existing) clearTimeout(existing);
      const timer = setTimeout(() => {
        saveExperience(exp);
        debounceTimers.current.delete(exp.id);
      }, DEBOUNCE_MS);
      debounceTimers.current.set(exp.id, timer);
    },
    [saveExperience]
  );

  const handleChange = useCallback(
    (id: string, field: keyof Experience, value: string | string[]) => {
      setExperiences((prev) => {
        const updated = prev.map((exp) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        );
        const changed = updated.find((e) => e.id === id);
        if (changed) debouncedSave(changed);
        return updated;
      });
    },
    [debouncedSave]
  );

  const handleAdd = useCallback(() => {
    const newExp = createBlankExperience(candidateId, experiences.length);
    pendingNewIds.current.add(newExp.id);
    setExperiences((prev) => [...prev, newExp]);
  }, [candidateId, experiences.length]);

  const handleRemove = useCallback(
    async (id: string) => {
      // Clear any pending save
      const timer = debounceTimers.current.get(id);
      if (timer) {
        clearTimeout(timer);
        debounceTimers.current.delete(id);
      }

      setExperiences((prev) => prev.filter((e) => e.id !== id));

      // Only delete from server if it's been persisted
      if (!pendingNewIds.current.has(id)) {
        try {
          await fetch(`/api/experiences/${id}`, { method: "DELETE" });
        } catch {
          setError("Failed to delete experience");
        }
      } else {
        pendingNewIds.current.delete(id);
      }
    },
    []
  );

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      setExperiences((prev) => {
        const oldIndex = prev.findIndex((e) => e.id === active.id);
        const newIndex = prev.findIndex((e) => e.id === over.id);
        const reordered = arrayMove(prev, oldIndex, newIndex).map(
          (exp, i) => ({ ...exp, sort_order: i })
        );
        return reordered;
      });

      // Persist new order
      setExperiences((prev) => {
        const orderedIds = prev
          .filter((e) => !pendingNewIds.current.has(e.id))
          .map((e) => e.id);
        if (orderedIds.length > 0) {
          fetch("/api/experiences/reorder", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ordered_ids: orderedIds }),
          }).catch(() => setError("Failed to save order"));
        }
        return prev;
      });
    },
    []
  );

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-hum-charcoal font-display">
            Experience
          </h2>
          <p className="text-xs text-hum-gray mt-0.5">
            Add your past household roles. Drag to reorder.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {saving && (
            <span className="text-xs text-hum-gray animate-pulse">
              Saving...
            </span>
          )}
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-terra-clay px-3 py-1.5 text-sm font-medium text-white hover:bg-terra-hover transition-colors shadow-hum-sm"
          >
            <PlusIcon />
            Add Role
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {experiences.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-hum-sand bg-hum-cream/50 py-10 text-center">
          <div className="w-12 h-12 rounded-xl bg-terra-light flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6 text-terra-clay"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
          </div>
          <p className="text-sm font-medium text-hum-charcoal">
            No experience added yet
          </p>
          <p className="text-xs text-hum-gray mt-1">
            Click &ldquo;Add Role&rdquo; to add your first household position.
          </p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={experiences.map((e) => e.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {experiences.map((exp) => (
                <ExperienceCard
                  key={exp.id}
                  experience={exp}
                  onChange={handleChange}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
}
