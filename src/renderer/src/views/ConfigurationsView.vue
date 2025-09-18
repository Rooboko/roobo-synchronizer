<template>
  <n-space vertical :size="24">
    <n-card title="启动游戏" :bordered="false">
      <n-space vertical>
        <n-form-item label="游戏配置">
          <n-select
            v-model:value="selectedConfigId"
            :options="configOptions"
            placeholder="选择启动配置"
            filterable
          />
        </n-form-item>

        <n-form-item label="游戏版本" v-if="selectedConfig">
          <n-select
            v-model:value="currentVersion"  
            :options="versionOptions"
            placeholder="选择游戏版本"
          />
        </n-form-item>

        <n-collapse>
          <n-collapse-item title="Java 设置" name="java">
            <n-form-item label="JVM 参数">
              <n-input
                v-model:value="currentJvmArgs"  
                type="textarea"
                placeholder="-Xmx2G -Xms1G"
              />
            </n-form-item>
          </n-collapse-item>
        </n-collapse>

        <n-button
          @click="launchGame"
          type="primary"
          :disabled="!currentVersion"  
          :loading="isLaunching"
        >
          {{ isLaunching ? '启动中...' : '启动游戏' }}
        </n-button>

        <n-log :log="gameLog" language="bash" :rows="10" />
      </n-space>
    </n-card>
  </n-space>
</template>

<script setup lang="ts">
import { LaunchConfiguration } from '@renderer/types/launcher';

const message = useMessage();


// 响应式数据
const configurations = ref<LaunchConfiguration[]>([]);
const selectedConfigId = ref('');
const isLaunching = ref(false);
const gameLog = ref('');

// 计算属性
const selectedConfig = computed(() => 
  configurations.value.find(config => config.id === selectedConfigId.value)
);

// 可写的计算属性
const currentVersion = computed({
  get: () => selectedConfig.value?.version || '',
  set: (value) => {
    const index = configurations.value.findIndex(config => config.id === selectedConfigId.value);
    if (index !== -1) {
      configurations.value[index].version = value;
    }
  }
});

// 可写的计算属性 for JVM Args
const currentJvmArgs = computed({
  get: () => selectedConfig.value?.jvmArgs || '',
  set: (value) => {
    const index = configurations.value.findIndex(config => config.id === selectedConfigId.value);
    alert(configurations.value[index].jvmArgs)
    if (index !== -1) {
      configurations.value[index].jvmArgs = value;
    }
  }
});

const configOptions = computed(() => 
  configurations.value.map(config => ({
    label: config.name,
    value: config.id
  }))
);

// 版本选项
const versionOptions = [
  { label: '1.20.1 (最新)', value: '1.20.1' },
  { label: '1.19.2', value: '1.19.2' },
  { label: '1.18.2', value: '1.18.2' },
];

// 生命周期
onMounted(async () => {
  await loadConfigurations();
});

async function loadConfigurations() {
  try {
    configurations.value = [
      {
        id: 'config-1',
        name: '默认配置',
        version: '1.20.1',
        javaPath: 'java',
        jvmArgs: '-Xmx2G -Xms1G'
      }
    ];
    selectedConfigId.value = configurations.value[0]?.id || '';
  } catch (error) {
    message.error('加载配置失败');
  }
}

async function launchGame() {
  if (!currentVersion.value) {  // 使用 currentVersion 而不是 selectedConfig.value?.version
    message.error('请选择游戏版本！');
    return;
  }

  isLaunching.value = true;
  gameLog.value = `[INFO] 启动 Minecraft ${currentVersion.value}...\n`;

  // 模拟启动过程
  setTimeout(() => {
    gameLog.value += '[INFO] 游戏启动成功！\n';
    isLaunching.value = false;
  }, 2000);
}
</script>