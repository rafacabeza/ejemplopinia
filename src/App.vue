<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-56 bg-slate-800 text-white flex flex-col">
      <div class="p-4 border-b border-slate-700">
        <h1 class="text-lg font-semibold">Mi App</h1>
      </div>
      <nav class="flex-1 p-3 space-y-1">
        <button
          @click="tabsStore.open('hola', 'Hola', 'HelloWorld')"
          class="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700 transition"
        >
          * Hola
        </button>
        <button
          @click="tabsStore.open('users', 'Usuarios', 'UsersPanel')"
          class="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700 transition"
        >
          👥 Usuarios
        </button>
        <button
          @click="tabsStore.open('orders', 'Pedidos', 'OrdersPanel')"
          class="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700 transition"
        >
          📦 Pedidos
        </button>
      </nav>
    </aside>

    <!-- Main -->
    <main class="flex-1 flex flex-col">
      <!-- Tabs -->
      <div
        class="bg-white border-b border-gray-200 flex"
        v-if="tabsStore.tabs.length"
      >
        <button
          v-for="tab in tabsStore.tabs"
          :key="tab.id"
          @click="tabsStore.activeId = tab.id"
          class="flex items-center gap-2 px-4 py-2 text-sm border-r border-gray-200 transition"
          :class="
            tab.id === tabsStore.activeId
              ? 'bg-blue-50 text-blue-600 border-b-2 border-b-blue-500'
              : 'hover:bg-gray-50 text-gray-600'
          "
        >
          {{ tab.title }}
          <span
            @click.stop="tabsStore.close(tab.id)"
            class="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded px-1"
          >
            ×
          </span>
        </button>
      </div>

      <!-- Content -->
      <div class="flex-1 p-6 overflow-auto">
        <keep-alive>
          <component :is="activeComponent" :key="tabsStore.activeId" />
        </keep-alive>

        <div
          v-if="!tabsStore.tabs.length"
          class="text-gray-400 text-center mt-20"
        >
          Selecciona una opción del menú
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useTabsStore } from './stores/tabs';
import UsersPanel from './components/UsersPanel.vue';
import OrdersPanel from './components/OrdersPanel.vue';
import HelloWorld from './components/HelloWorld.vue';


const tabsStore = useTabsStore();

const components = { UsersPanel, OrdersPanel, HelloWorld };
const activeTab = computed(() =>
  tabsStore.tabs.find((t) => t.id === tabsStore.activeId)
);
const activeComponent = computed(() =>
  activeTab.value ? components[activeTab.value.componentName] : null
);
</script>
