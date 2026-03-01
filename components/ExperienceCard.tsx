"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  onRemove: (id: string) => void;
  onChange: (id: string, field: keyof Experience, value: string | string[]) => void;
}

export default function ExperienceCard({
  experience,
  onRemove,
  onChange,
}: ExperienceCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: experience.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-hum-white border border-hum-sand/80 rounded-xl p-5 shadow-hum-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab text-hum-gray hover:text-hum-charcoal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
          </svg>
        </div>
        <button
          onClick={() => onRemove(experience.id)}
          className="text-xs text-hum-gray hover:text-red-500 transition-colors"
        >
          Remove
        </button>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          value={experience.role_title || ""}
          onChange={(e) => onChange(experience.id, "role_title", e.target.value)}
          placeholder="Role title (e.g., House Manager)"
          className="w-full px-3 py-2 text-sm border border-hum-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terra-clay/30"
        />
        <input
          type="text"
          value={experience.family_description || ""}
          onChange={(e) => onChange(experience.id, "family_description", e.target.value)}
          placeholder="e.g., Family of 4 in Coral Gables, FL"
          className="w-full px-3 py-2 text-sm border border-hum-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terra-clay/30"
        />
        <input
          type="text"
          value={experience.duration || ""}
          onChange={(e) => onChange(experience.id, "duration", e.target.value)}
          placeholder="e.g., 2 years"
          className="w-full px-3 py-2 text-sm border border-hum-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terra-clay/30"
        />
        <textarea
          value={(experience.responsibilities || []).join("\n")}
          onChange={(e) => onChange(experience.id, "responsibilities", e.target.value.split("\n"))}
          placeholder="Key responsibilities (one per line)"
          rows={3}
          className="w-full px-3 py-2 text-sm border border-hum-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terra-clay/30"
        />
        <textarea
          value={(experience.achievements || []).join("\n")}
          onChange={(e) => onChange(experience.id, "achievements", e.target.value.split("\n"))}
          placeholder="Key achievements (one per line)"
          rows={2}
          className="w-full px-3 py-2 text-sm border border-hum-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terra-clay/30"
        />
      </div>
    </div>
  );
}
