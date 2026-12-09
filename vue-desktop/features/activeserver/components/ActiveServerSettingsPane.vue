<script setup lang="ts">
import { t } from '@/commons/i18n/i18n'
import { isDemoUser } from '@/commons/utils/mobileCredentials'

import {
  getActiveServerCredentialsHintText,
  getActiveServerDemoHintText,
  parseActiveServerSettingsFromBootstrap,
} from '../utils/parseActiveServerSettings'

const settings = parseActiveServerSettingsFromBootstrap()
const credentialsHintText = getActiveServerCredentialsHintText()
const demoHintText = getActiveServerDemoHintText(settings.productName)
const isDemo = isDemoUser()
</script>

<template>
  <div class="panel_top">
    <h2 class="settings_heading">
      {{ t('ACTIVESERVER/HEADING_SETTINGS_TAB') }}
    </h2>
  </div>
  <div class="panel_center">
    <div class="fields">
      <div class="fieldset">
        <div class="row">
          <span class="value">{{ t('ACTIVESERVER/INFO_SETTINGS_TAB') }}</span>
        </div>
        <div class="row">
          <span class="label">{{ t('ACTIVESERVER/LABEL_SERVER_URL') }}</span>
          <span class="value">{{ settings.server }}</span>
        </div>
        <div class="row">
          <div class="hint">{{ credentialsHintText }}</div>
          <div
            v-if="isDemo"
            class="hint"
            v-html="t('COREWEBCLIENT/INFO_DEMO_MOBILE_CREDENTIALS_HTML')"
          ></div>
        </div>
        <div v-if="isDemo" class="row">
          <div class="hint" v-html="demoHintText"></div>
        </div>
        <div v-if="settings.linkToManual" class="row">
          <span class="value">
            <a :href="settings.linkToManual" target="_blank" rel="noopener noreferrer">
              {{ t('ACTIVESERVER/LINK_TO_MANUAL') }}
            </a>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
