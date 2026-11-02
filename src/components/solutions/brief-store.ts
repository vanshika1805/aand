'use client';

import { useSyncExternalStore } from 'react';

/**
 * The visitor's "Make it yours" choices, shared by the demo brand bar and the build brief on a page,
 * and remembered across solution pages on this device (a convenience only: if storage is blocked,
 * everything still works for the current page).
 */
export interface Picks {
  addOns: string[];
  integrations: string[];
  platforms: string[];
  languages: string[];
  hosting: string;
  users: string;
}

export interface BriefState {
  /** Business name shown inside the demo */
  name: string;
  /** Brand colour (hex) the demo is re-skinned with; '' = the solution's own colour */
  color: string;
  picks: Record<string, Picks>;
}

const KEY = 'aan:brief';
const EMPTY: BriefState = { name: '', color: '', picks: {} };

let state: BriefState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<BriefState>) };
  } catch {
    // storage blocked or corrupt — start fresh
  }
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage blocked — choices last for this page only
  }
}

export function updateBrief(patch: Partial<BriefState> | ((s: BriefState) => Partial<BriefState>)) {
  load();
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  save();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  // A first read from storage may differ from the server snapshot: let subscribers re-render once.
  queueMicrotask(listener);
  return () => listeners.delete(listener);
}

export function useBrief(): BriefState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  );
}

export const defaultPicks: Picks = { addOns: [], integrations: [], platforms: [], languages: ['English'], hosting: 'Our cloud', users: '' };
