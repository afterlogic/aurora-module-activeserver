import { markRaw } from 'vue'

import { isClientModuleAvailable } from '@/commons/utils/settings'

import { registerSettingsTab } from '@/features/settings/utils/settingsTabsRegistry'

import ActiveServerSettingsPane from './components/ActiveServerSettingsPane.vue'
import { parseActiveServerSettingsFromBootstrap } from './utils/parseActiveServerSettings'

export function registerActiveServerSettingsTabs(): void {
  if (!isClientModuleAvailable('ActiveServer')) {
    return
  }

  const settings = parseActiveServerSettingsFromBootstrap()

  if (!settings.enableModuleForUser) {
    return
  }

  registerSettingsTab({
    name: 'activeserver',
    titleKey: 'ACTIVESERVER/LABEL_SETTINGS_TAB',
    component: markRaw(ActiveServerSettingsPane),
  })
}
