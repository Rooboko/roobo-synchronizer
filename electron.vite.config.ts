import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src'),
      }
    },
    plugins: [
      vue(),
      AutoImport({
        imports: [
          {
            'naive-ui': ['useDialog', 'useMessage', 'useNotification', 'useLoadingBar', 'createDiscreteApi']
          },
          'vue', // 自动导入 Vue API，如 ref、computed 等
          'vue-router', // 自动导入 Vue Router API
          'pinia', // 自动导入 Pinia 状态管理库
        ],
        dts: 'src/auto-imports.d.ts', // 生成 TypeScript 类型声明文件
        dirs: ['src/composables', 'src/stores'], // 自动扫描指定目录下的模块,
        resolvers: [NaiveUiResolver()]
      }),
      Components({
        resolvers: [NaiveUiResolver()]
      })
    ]
  }
})
