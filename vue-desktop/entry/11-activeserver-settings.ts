import type { DesktopModule } from '@/commons/desktopModules'
import { registerActiveServerSettingsTabs } from '@/features/activeserver/registerSettingsTabs'

export default {
  settingsTabs: { order: 90, register: registerActiveServerSettingsTabs },
} satisfies DesktopModule
