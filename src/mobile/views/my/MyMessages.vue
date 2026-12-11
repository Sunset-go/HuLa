<template>
  <MobileScaffold :show-footer="false">
    <template #header>
      <HeaderBar :isOfficial="false" border :hidden-right="true" :room-name="t('mobile_mymessage.title')" />
    </template>

    <template #container>
      <div class="flex flex-col overflow-auto h-full relative">
        <div class="flex flex-col p-[10px_20px_0px_20px] gap-20px">
          <n-tabs :default-value="activeTabName" animated class="h-full overflow-hidden tab">
            <n-tab-pane
              v-for="tab in tabOptions"
              :key="tab.name"
              :name="tab.name"
              :tab="tab.tab"
              display-directive="show:lazy"
              class="flex flex-col gap-4">
              <MobileApplyList :close-header="true" :type="tab.name === 'friend-message' ? 'friend' : 'group'" />
              <div class="w-full" style="height: 1px"></div>
            </n-tab-pane>
          </n-tabs>
        </div>
      </div>
    </template>
  </MobileScaffold>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const activeTabName = 'friend-message'

const tabOptions = reactive([
  {
    tab: t('mobile_mymessage.tab.friend_messages'),
    name: 'friend-message'
  },
  {
    tab: t('mobile_mymessage.tab.group_messages'),
    name: 'group-message'
  }
])
</script>

<style scoped></style>
