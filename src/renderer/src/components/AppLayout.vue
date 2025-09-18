<template>
  <n-layout has-sider style="height: 100vh;">
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="80"
      :width="240"
      show-trigger="bar"
      @update:collapsed="handleCollapse"

    >
      <div class="logo-container" :class="{ collapsed }">
        <div class="avatar-section">
          <n-avatar :size="60" :src="atri_imag" class="logo-avatar"/>
        </div>
        <div class="name-section" v-if="!collapsed">
          <span class="app-name">Roobo</span>
          <span class="app-subtitle">Synchronizer</span>
        </div>
      </div>
      
      <n-menu
        v-model:value="activeKey"
        :collapsed-width="80"
        :collapsed-icon-size="22"
        :options="menuOptions"
      />
    </n-layout-sider>

    <n-layout>
      <n-layout-header bordered>
        <global-header class="drag" />
      </n-layout-header>
      <n-layout-content content-style="padding: 24px;">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
// 不需要手动导入 NLayout, NLayoutSider, NMenu 等组件
// AutoImport 会自动处理

import { type MenuOption,NIcon } from 'naive-ui';
import {
  HomeOutline,
  CubeOutline,
  FolderOutline,
  SettingsOutline
} from '@vicons/ionicons5';
import { RouterLink } from 'vue-router';
import atri_imag from '../assets/ATRI-YES.png'

let activeKey = ref('home');
const collapsed = ref(false)

function handleCollapse(isCollapse:boolean){
  collapsed.value = isCollapse
}
// 菜单配置
const menuOptions: MenuOption[] = [
  {
    label: () => h(RouterLink, { to: { path:"/home" } }, { default: () => '首页' }),
    key: 'home',
    icon: renderIcon(HomeOutline)
  },
  {
    label: () => h(RouterLink, { to: { path: '/configs' } }, { default: () => '游戏配置' }),
    key: 'configs',
    icon: renderIcon(CubeOutline)
  },
  {
    label: '资源管理',
    key: 'resources',
    icon: renderIcon(FolderOutline),
    children: [
      {
        label: () => h(RouterLink, { to: { path: '/mods' } }, { default: () => '模组' }),
        key: 'mods'
      },
      {
        label: () => h(RouterLink, { to: { path: '/resourcePacks' } }, { default: () => '资源包' }),
        key: 'resource-packs'
      }
    ]
  },
  // {
  //   label: () => h(RouterLink, { to: { path: '/settings' } }, { default: () => '设置' }),
  //   key: 'settings',
  //   icon: renderIcon(SettingsOutline)
  // }
];

// 图标渲染函数
function renderIcon(icon: Component) {
  return () => h(NIcon, null, { default: () => h(icon) });
}
</script>

<style scoped>
.logo-container {
  height: 140px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  transition: all 0.3s ease;
}

.avatar-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.name-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
}

.app-name {
  font-size: 1.4em;
  font-weight: 800;
  color: var(--n-text-color);
  white-space: nowrap;
  overflow: hidden;
  line-height: 1.2;
}

.app-subtitle {
  font-size: 0.9em;
  font-weight: 500;
  color: var(--n-text-color-secondary);
  opacity: 0.8;
  white-space: nowrap;
  overflow: hidden;
}

/* 收起状态 */
.logo-container.collapsed {
  justify-content: center;
  gap: 0;
  padding: 16px;
}

.logo-container.collapsed .name-section {
  display: none;
}

.logo-container.collapsed .logo-avatar {
  transform: scale(0.9);
}

.drag {
  app-region: drag;
}

</style>