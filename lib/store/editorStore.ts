"use client";

import { create } from "zustand";
import type { PageData, PageSection } from "@/lib/types";

interface EditorState {
  pageData: PageData | null;
  isSaving: boolean;
  lastSaved: Date | null;
  setPageData: (data: PageData) => void;
  updateSection: (sectionId: string, data: Record<string, unknown>) => void;
  updateSettings: (settings: Partial<PageData["settings"]>) => void;
  updateSEO: (seo: Partial<PageData["seo"]>) => void;
  reorderSections: (sections: PageSection[]) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  setSaving: (saving: boolean) => void;
  setLastSaved: (date: Date) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  pageData: null,
  isSaving: false,
  lastSaved: null,
  setPageData: (data) => set({ pageData: data }),
  updateSection: (sectionId, data) =>
    set((state) => {
      if (!state.pageData) return state;
      return {
        pageData: {
          ...state.pageData,
          sections: state.pageData.sections.map((s) =>
            s.id === sectionId ? { ...s, data: { ...s.data, ...data } } : s
          ),
        },
      };
    }),
  updateSettings: (settings) =>
    set((state) => {
      if (!state.pageData) return state;
      return {
        pageData: {
          ...state.pageData,
          settings: { ...state.pageData.settings, ...settings },
        },
      };
    }),
  updateSEO: (seo) =>
    set((state) => {
      if (!state.pageData) return state;
      return {
        pageData: {
          ...state.pageData,
          seo: { ...state.pageData.seo, ...seo },
        },
      };
    }),
  reorderSections: (sections) =>
    set((state) => {
      if (!state.pageData) return state;
      return { pageData: { ...state.pageData, sections } };
    }),
  toggleSectionVisibility: (sectionId) =>
    set((state) => {
      if (!state.pageData) return state;
      return {
        pageData: {
          ...state.pageData,
          sections: state.pageData.sections.map((s) =>
            s.id === sectionId ? { ...s, visible: !s.visible } : s
          ),
        },
      };
    }),
  setSaving: (isSaving) => set({ isSaving }),
  setLastSaved: (lastSaved) => set({ lastSaved }),
}));
