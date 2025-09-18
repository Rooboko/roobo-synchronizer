<template>
  <n-space vertical>
    <n-switch v-model:value="is_server">
      <template #checked>
        服务端模式
      </template>
      <template #unchecked>
        客户端模式
      </template>
    </n-switch>
  </n-space>
</template>

<script setup lang="ts">
  import { NIcon } from 'naive-ui'

  const is_server = ref(false)

</script>