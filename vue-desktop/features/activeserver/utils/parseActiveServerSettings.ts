import { t } from '@/commons/i18n/i18n'
import { getRawSetting, getStringSetting } from '@/commons/utils/settings'
import { getUserPublicId } from '@/commons/utils/user'

import type { ActiveServerModuleSettings } from '../types/activeServerSettings'

function readSection(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>
  }

  return {}
}

function readBool(value: unknown, defaultValue = false): boolean {
  if (value === true || value === 'true' || value === 'True') {
    return true
  }

  if (value === false || value === 'false' || value === 'False') {
    return false
  }

  return defaultValue
}

function readString(value: unknown, defaultValue = ''): string {
  return typeof value === 'string' ? value : defaultValue
}

export function parseActiveServerSettingsFromBootstrap(): ActiveServerModuleSettings {
  const section = readSection(getRawSetting('ActiveServer'))

  return {
    enableModuleForUser: readBool(section.EnableModuleForUser, false),
    server: readString(section.Server),
    linkToManual: readString(section.LinkToManual),
    productName: getStringSetting('Core.ProductName'),
  }
}

export function getActiveServerCredentialsHintText(): string {
  return t('ACTIVESERVER/INFO_CREDENTIALS', { EMAIL: getUserPublicId() })
}

export function getActiveServerDemoHintText(productName: string): string {
  return t('ACTIVESERVER/INFO_DEMO', { PRODUCT_NAME: productName })
}
