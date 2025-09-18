<template>
  <n-card title="模组管理" :bordered="false">
    <n-space vertical>
      <n-upload
        action="#"
        :custom-request="handleUploadMod"
        accept=".jar,.zip"
        directory-dnd
      >
        <n-upload-dragger>
          <div style="margin-bottom: 12px">
            <n-icon size="48" :depth="3">
              <archive-outline />
            </n-icon>
          </div>
          <n-text style="font-size: 16px">
            点击或拖动 .jar 文件到此区域上传
          </n-text>
        </n-upload-dragger>
      </n-upload>

      <n-data-table
        :columns="modColumns"
        :data="modList"
        :pagination="pagination"
        :row-key="row => row.fileName"
      >
        <template #enabled="{ row }">
          <n-switch v-model:value="row.enabled" @update:value="toggleMod(row)" />
        </template>
        <template #actions="{ row }">
          <n-button quaternary type="error" @click="removeMod(row)">
            删除
          </n-button>
        </template>
      </n-data-table>
    </n-space>
  </n-card>
</template>

<script setup lang="ts">
import { type DataTableColumns } from 'naive-ui';
import { ArchiveOutline } from '@vicons/ionicons5';
import { ModFile } from '@renderer/types/launcher';

const message = useMessage();
const modList = ref<ModFile[]>([]);

// 表格列定义
const modColumns: DataTableColumns<ModFile> = [
  { 
    title: '启用', 
    key: 'enabled',
    // render: row => h('div', h($slots.enabled, { row }))
  },
  { title: '文件名', key: 'fileName' },
  { title: '版本', key: 'version' },
  { 
    title: '大小', 
    key: 'size',
    render: row => `${(row.size / 1024 / 1024).toFixed(2)} MB`
  },
  { 
    title: '操作', 
    key: 'actions',
    // render: row => h('div', h($slots.actions, { row }))
  }
];

const pagination = { pageSize: 10 };

onMounted(loadMods);

async function loadMods() {
  // 加载模组列表
  modList.value = [];
}

function handleUploadMod({ file }: { file: File }) {
  const modFile: ModFile = {
    fileName: file.name,
    filePath: '',
    size: file.size,
    enabled: true
  };
  modList.value.push(modFile);
  message.success(`已添加: ${file.name}`);
}

function toggleMod(mod: ModFile) {
  message.info(`${mod.fileName} ${mod.enabled ? '启用' : '禁用'}`);
}

function removeMod(mod: ModFile) {
  modList.value = modList.value.filter(m => m.fileName !== mod.fileName);
  message.success(`已删除: ${mod.fileName}`);
}
</script>