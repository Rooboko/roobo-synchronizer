// 游戏版本类型
export interface GameVersion {
  id: string;
  type: 'release' | 'snapshot' | 'old_beta' | 'old_alpha';
  releaseTime: Date;
}

// 启动配置类型
export interface LaunchConfiguration {
  id: string;
  name: string;
  version: string;
  javaPath: string;
  jvmArgs: string;
  gameDir?: string;
  lastLaunched?: Date;
}

// 模组文件类型
export interface ModFile {
  fileName: string;
  filePath: string;
  size: number;
  version?: string;
  enabled: boolean;
}