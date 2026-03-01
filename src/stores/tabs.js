import { defineStore } from 'pinia';

export const useTabsStore = defineStore('tabs', {
  state: () => ({
    tabs: [],
    activeId: null,
  }),
  actions: {
    open(id, title, componentName) {
      if (!this.tabs.find((t) => t.id === id)) {
        this.tabs.push({ id, title, componentName });
      }
      this.activeId = id;
    },
    close(id) {
      const index = this.tabs.findIndex((t) => t.id === id);
      this.tabs.splice(index, 1);
      if (this.activeId === id) {
        this.activeId = this.tabs[0]?.id || null;
      }
    },
  },
});
