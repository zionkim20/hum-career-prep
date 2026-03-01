'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { SKILL_CATEGORIES } from '@/lib/skills-data';
import { Skill, SkillCategory } from '@/lib/types';

interface SkillsCapabilitiesProps {
  candidateId: string;
  initialSkills: Skill[];
}

export default function SkillsCapabilities({ candidateId, initialSkills }: SkillsCapabilitiesProps) {
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(() => {
    const set = new Set<string>();
    initialSkills.forEach((s) => set.add(`${s.category}:${s.skill_name}`));
    return set;
  });
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(() => {
    // Auto-expand categories that have selected skills
    const expanded = new Set<string>();
    initialSkills.forEach((s) => expanded.add(s.category));
    return expanded;
  });
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const makeKey = (category: SkillCategory, skillName: string) => `${category}:${skillName}`;

  const isSelected = (category: SkillCategory, skillName: string) =>
    selectedSkills.has(makeKey(category, skillName));

  const saveSkills = useCallback(async (skills: Set<string>) => {
    setSaving(true);
    setSaveStatus('idle');

    const skillEntries = Array.from(skills).map((key) => {
      const [category, ...nameParts] = key.split(':');
      return { category, skill_name: nameParts.join(':') };
    });

    try {
      const res = await fetch('/api/skills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId, skills: skillEntries }),
      });

      if (!res.ok) throw new Error('Failed to save');
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } finally {
      setSaving(false);
    }
  }, [candidateId]);

  const toggleSkill = useCallback((category: SkillCategory, skillName: string) => {
    setSelectedSkills((prev) => {
      const next = new Set(prev);
      const key = makeKey(category, skillName);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      // Debounced save
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = setTimeout(() => saveSkills(next), 1000);

      return next;
    });
  }, [saveSkills]);

  const toggleCategory = useCallback((category: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);

  const totalSelected = selectedSkills.size;
  const getCountForCategory = (category: SkillCategory) =>
    Array.from(selectedSkills).filter((key) => key.startsWith(`${category}:`)).length;

  return (
    <div className="bg-hum-white border border-hum-sand/80 rounded-2xl px-6 sm:px-8 py-6 shadow-hum-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <p className="text-[10px] font-semibold text-hum-gray uppercase tracking-wider">
          Skills & Capabilities
        </p>
        <div className="flex items-center gap-2">
          {saving && (
            <span className="text-[11px] text-hum-gray">Saving...</span>
          )}
          {saveStatus === 'saved' && (
            <span className="text-[11px] text-success font-medium">Saved</span>
          )}
          {saveStatus === 'error' && (
            <span className="text-[11px] text-warning font-medium">Error saving</span>
          )}
        </div>
      </div>
      <p className="text-sm text-hum-body mb-5">
        Select the skills that best describe your capabilities. These map to HUM&apos;s evaluation framework.
      </p>

      {/* Selected count */}
      {totalSelected > 0 && (
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-terra-clay bg-terra-light rounded-full px-3 py-1.5">
            {totalSelected} skill{totalSelected !== 1 ? 's' : ''} selected
          </span>
        </div>
      )}

      {/* Category sections */}
      <div className="space-y-2">
        {SKILL_CATEGORIES.map((category) => {
          const isExpanded = expandedCategories.has(category.key);
          const count = getCountForCategory(category.key);

          return (
            <div
              key={category.key}
              className="border border-hum-sand/60 rounded-xl overflow-hidden"
            >
              {/* Category header - clickable to expand/collapse */}
              <button
                onClick={() => toggleCategory(category.key)}
                className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-hum-cream/30 transition-colors text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    count > 0 ? 'bg-terra-light' : 'bg-hum-cream'
                  }`}>
                    <CategoryIcon category={category.key} hasSelected={count > 0} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-hum-charcoal">
                        {category.label}
                      </span>
                      {count > 0 && (
                        <span className="text-[10px] font-medium text-terra-clay bg-terra-light rounded-full px-2 py-0.5">
                          {count}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-hum-gray leading-snug truncate">
                      {category.description}
                    </p>
                  </div>
                </div>
                <svg
                  className={`w-4 h-4 text-hum-gray flex-shrink-0 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Skill tags - shown when expanded */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const selected = isSelected(category.key, skill);
                      return (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(category.key, skill)}
                          className={`text-xs font-medium rounded-full px-3.5 py-1.5 transition-all duration-150 ${
                            selected
                              ? 'bg-terra-clay text-white shadow-hum-sm'
                              : 'bg-hum-cream text-hum-charcoal hover:bg-hum-sand/60 hover:text-hum-charcoal'
                          }`}
                        >
                          {selected && (
                            <svg
                              className="w-3 h-3 inline mr-1 -mt-0.5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CategoryIcon({ category, hasSelected }: { category: SkillCategory; hasSelected: boolean }) {
  const colorClass = hasSelected ? 'text-terra-clay' : 'text-hum-gray';

  const icons: Record<SkillCategory, React.ReactNode> = {
    ownership: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    systems: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    proactivity: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    communication: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    eq: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    standards: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    problem_solving: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    hm_depth: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    long_term_fit: (
      <svg className={`w-4 h-4 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  };

  return icons[category] || null;
}
