<script setup lang="ts">
import router from './router';
import AppLayout from './components/AppLayout.vue';




const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')
</script>

<template>
  <n-message-provider>
    <n-notification-provider>
      <n-dialog-provider>
        <n-loading-bar-provider>
            <AppLayout>
              <router-view />
            </AppLayout>
        </n-loading-bar-provider>
      </n-dialog-provider>
    </n-notification-provider>
  </n-message-provider>
</template>
