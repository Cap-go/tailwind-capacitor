<template>
  <div class="demo-capture-root safe-areas min-h-screen w-full text-slate-900 dark:text-white">
    <div
      v-if="isOverlayScene"
      aria-hidden="true"
      class="capture-page-bg fixed inset-0 z-0 bg-gradient-to-br from-sky-300 via-violet-200 to-emerald-200 dark:from-zinc-950 dark:via-indigo-950 dark:to-zinc-900"
    >
      <div class="pt-14-safe pb-8 pl-8-safe pr-8-safe max-w-2xl">
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
          Demo page behind overlay
        </h1>
        <p class="mt-2 text-slate-700 dark:text-slate-300">
          Color blocks stay visible through the backdrop dim.
        </p>
        <div class="mt-6 grid grid-cols-4 gap-2">
          <div
            v-for="n in 16"
            :key="n"
            class="h-12 rounded-lg border border-black/10"
            :class="
              n % 4 === 0
                ? 'bg-rose-500'
                : n % 4 === 1
                  ? 'bg-cyan-500'
                  : n % 4 === 2
                    ? 'bg-amber-400'
                    : 'bg-indigo-500'
            "
          />
        </div>
      </div>
    </div>

    <div
      id="capture-root"
      class="relative z-20 min-h-screen w-full"
      :class="
        isOverlayScene
          ? 'bg-transparent'
          : isFullBleedScene
            ? ''
            : 'flex flex-col items-center justify-center pt-12-safe pb-12-safe pl-6-safe pr-6-safe'
      "
      :style="
        isOverlayScene
          ? undefined
          : { backgroundColor: darkMode ? '#09090b' : '#f5f5f5' }
      "
    >
      <Sheet
        v-if="scene === 'sheet'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
      >
        <div class="p-6 text-center bg-white dark:bg-zinc-900">Sheet content</div>
      </Sheet>

      <Actions
        v-else-if="scene === 'actions'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
      >
        <ActionsGroup>
          <ActionsButton>Primary</ActionsButton>
        </ActionsGroup>
      </Actions>

      <Dialog
        v-else-if="scene === 'dialog'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
      >
        <template #title>Dialog title</template>
        Dialog body text for backdrop capture.
      </Dialog>

      <Popover
        v-else-if="scene === 'popover'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
      >
        Popover surface
      </Popover>

      <Popup
        v-else-if="scene === 'popup'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
        size="w-[min(20rem,92vw)]"
      >
        <div
          class="p-6 text-center bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-xl shadow-lg min-h-32"
        >
          Popup surface
        </div>
      </Popup>

      <template v-else-if="scene === 'toast'">
        <Notification
          opened
          :ios="isIos"
          :material="!isIos"
          title="Tailwind Capacitor"
          title-right-text="now"
          subtitle="Notification"
          text="Centred on wide screens, below the status bar and cutout."
        />
        <Toast opened position="center" :ios="isIos" :material="!isIos">
          <div class="shrink">Toast stays inside the safe area</div>
          <template #button>
            <Button clear inline :ios="isIos" :material="!isIos">Undo</Button>
          </template>
        </Toast>
      </template>

      <Panel
        v-else-if="scene === 'panel'"
        :opened="true"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
      >
        Panel surface
      </Panel>

      <Button
        v-else-if="scene === 'button-outline'"
        id="capture-outline"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
        outline
        class="w-56 text-base h-11"
      >
        Outline
      </Button>

      <Button
        v-else-if="scene === 'button-clear'"
        id="capture-clear"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
        clear
        class="w-56 text-base h-11"
      >
        Clear
      </Button>

      <Button
        v-else-if="scene === 'button-tonal'"
        id="capture-tonal"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
        tonal
        class="w-56 text-base h-11"
      >
        Tonal
      </Button>

      <Button
        v-else-if="scene === 'button-tonal-custom'"
        id="capture-tonal-custom"
        :ios="platformTheme === 'ios'"
        :material="platformTheme === 'material'"
        tonal
        class="w-56 text-base h-11"
        :colors="tonalCustom"
      >
        Tonal custom
      </Button>

      <div
        v-else-if="scene === 'progressbar-material'"
        id="capture-progressbar"
        class="w-full max-w-md rounded-xl px-6 py-6 bg-md-light-surface dark:bg-md-dark-surface"
      >
        <Progressbar
          :ios="platformTheme === 'ios'"
          :material="platformTheme === 'material'"
          :progress="0.45"
          class="!h-2 w-full"
        />
      </div>

      <div v-else-if="scene === 'range'" id="capture-range" class="w-full max-w-md">
        <Range
          :ios="platformTheme === 'ios'"
          :material="platformTheme === 'material'"
          :value="50"
          :min="0"
          :max="100"
        />
      </div>

      <div
        v-else-if="scene === 'controls'"
        id="capture-controls"
        class="w-full max-w-md space-y-5"
      >
        <div class="flex items-center gap-4">
          <Toggle :checked="toggleA" :ios="isIos" :material="!isIos" @change="toggleA = !toggleA" />
          <Toggle :checked="!toggleA" :ios="isIos" :material="!isIos" @change="toggleA = !toggleA" />
          <Checkbox :checked="toggleA" :ios="isIos" :material="!isIos" @change="toggleA = !toggleA" />
          <Radio :checked="toggleA" :ios="isIos" :material="!isIos" @change="toggleA = !toggleA" />
          <Preloader :ios="isIos" :material="!isIos" />
          <Badge :ios="isIos" :material="!isIos">{{ count }}</Badge>
        </div>
        <Segmented strong :ios="isIos" :material="!isIos">
          <SegmentedButton strong :active="seg === 0" :ios="isIos" :material="!isIos" @click="seg = 0">One</SegmentedButton>
          <SegmentedButton strong :active="seg === 1" :ios="isIos" :material="!isIos" @click="seg = 1">Two</SegmentedButton>
          <SegmentedButton strong :active="seg === 2" :ios="isIos" :material="!isIos" @click="seg = 2">Three</SegmentedButton>
        </Segmented>
        <div class="flex items-center gap-4">
          <Stepper :value="count" :ios="isIos" :material="!isIos" @minus="count--" @plus="count++" />
          <Chip delete-button :ios="isIos" :material="!isIos">Chip</Chip>
        </div>
        <Range :value="40" :min="0" :max="100" :ios="isIos" :material="!isIos" />
        <Button id="capture-ripple" large :ios="isIos" :material="!isIos">Press me</Button>
        <div class="flex items-center gap-4">
          <Stepper id="capture-stepper-outline" outline :value="count" :ios="isIos" :material="!isIos" @minus="count--" @plus="count++" />
          <Button id="capture-button-outline" outline :ios="isIos" :material="!isIos">Outline</Button>
        </div>
      </div>

      <div
        v-else-if="scene === 'bars'"
        id="capture-bars"
        class="w-full min-h-dvh pb-24-safe"
      >
        <Navbar title="Navbar" subtitle="Left and right safe areas" :ios="isIos" :material="!isIos">
          <template #left>
            <NavbarBackLink :ios="isIos" :material="!isIos" @click.prevent />
          </template>
          <template #right>
            <Link navbar :ios="isIos" :material="!isIos">Edit</Link>
          </template>
        </Navbar>
        <List strong inset :ios="isIos" :material="!isIos">
          <ListItem title="Inset list row" after="Detail" :ios="isIos" :material="!isIos" />
          <ListItem title="Another row" after="42" :ios="isIos" :material="!isIos" />
        </List>
        <List strong :ios="isIos" :material="!isIos">
          <ListItem title="Full-width list row" after="Detail" :ios="isIos" :material="!isIos" />
          <ListItem title="Text keeps clear of side cutouts" :ios="isIos" :material="!isIos" />
        </List>
        <MenuList strong inset :ios="isIos" :material="!isIos">
          <MenuListItem title="Menu item A" :ios="isIos" :material="!isIos" />
          <MenuListItem title="Menu item B" :ios="isIos" :material="!isIos" />
        </MenuList>
        <Tabbar labels class="fixed bottom-0 start-0 z-30" :ios="isIos" :material="!isIos">
          <TabbarLink active label="Home" :ios="isIos" :material="!isIos" />
          <TabbarLink label="Search" :ios="isIos" :material="!isIos" />
          <TabbarLink label="Settings" :ios="isIos" :material="!isIos" />
        </Tabbar>
      </div>

      <div
        v-else-if="scene === 'navbar-scroll'"
        id="capture-navbar"
        class="demo-page w-full min-h-[240vh]"
      >
        <Navbar title="Tailwind Capacitor Demo" />
        <div
          v-for="n in 24"
          :key="n"
          class="capture-scroll-block ms-4-safe me-4-safe my-3 rounded-lg border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-zinc-900"
        >
          Scroll block {{ n }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import {
  Sheet,
  Actions,
  ActionsGroup,
  ActionsButton,
  Dialog,
  Popover,
  Popup,
  Panel,
  Button,
  Progressbar,
  Range,
  Navbar,
  Toggle,
  Checkbox,
  Radio,
  Preloader,
  Badge,
  Segmented,
  SegmentedButton,
  Stepper,
  Chip,
  Toast,
  Notification,
  List,
  ListItem,
  MenuList,
  MenuListItem,
  Tabbar,
  TabbarLink,
  Link,
  NavbarBackLink,
} from '@/capacitor/index.js'

const props = defineProps({
  scene: { type: String, required: true },
  platformTheme: { type: String, required: true },
  darkMode: { type: Boolean, required: true },
})

const OVERLAY_SCENES = new Set([
  'sheet',
  'actions',
  'dialog',
  'popover',
  'popup',
  'panel',
  'toast',
])

const FULL_BLEED_SCENES = new Set(['bars', 'navbar-scroll'])

const isOverlayScene = computed(() => OVERLAY_SCENES.has(props.scene))
const isFullBleedScene = computed(() => FULL_BLEED_SCENES.has(props.scene))
const isIos = computed(() => props.platformTheme === 'ios')
const toggleA = ref(false)
const seg = ref(0)
const count = ref(8)

const tonalCustom = {
  tonalBgIos: 'bg-lime-500',
  tonalTextIos: 'text-lime-950',
  tonalBgMaterial: 'bg-lime-500',
  tonalTextMaterial: 'text-lime-950',
}

function applyDocumentTheme() {
  const el = document.documentElement
  el.classList.remove('ios', 'md', 'material', 'dark', 'light')
  if (props.platformTheme === 'ios') {
    el.classList.add('ios')
  } else {
    el.classList.add('md', 'material')
  }
  if (props.darkMode) {
    el.classList.add('dark')
  } else {
    el.classList.add('light')
  }
  el.style.colorScheme = props.darkMode ? 'dark' : 'light'
}

watch(
  () => [props.platformTheme, props.darkMode],
  applyDocumentTheme,
  { immediate: true }
)
onMounted(applyDocumentTheme)
</script>