<template>
  <div
    class="SingleControlsComponent"
    :class="`SingleControlsComponent--bg--${backgroundColor || 'yellow'} SingleControlsComponent__icon--${icon}`"
    :style="{ '--391e051d': rotate || '0deg', transform: `rotate(${rotate || '0deg'})` }"
  >
    <span v-if="icon === 'zoomOut'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 7">
        <path d="m.716 6.129-.16-4.57L20.286.872l.16 4.57-19.729.688Z" />
      </svg>
    </span>
    <span v-else-if="icon === 'zoomIn'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 21">
        <path d="M7.893 20.285 8.582.557l4.569.16-.69 19.728-4.568-.16ZM.556 12.461l.16-4.569 19.727.69-.16 4.568-19.727-.689Z" />
      </svg>
    </span>
    <span v-else-if="icon === 'sound-off'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 23 15">
        <path fill="#202020" fill-rule="evenodd" d="M0 3.529h5.334L11.686 0v14.666l-6.352-3.529H0V3.53Z" clip-rule="evenodd" />
        <g stroke="#202020" stroke-linecap="round" stroke-width="2">
          <path d="m14 4 7.071 7.071M21.297 4l-7.07 7.071" />
        </g>
      </svg>
    </span>
    <span v-else-if="icon === 'sound-on'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 23 15">
        <path fill="#202020" fill-rule="evenodd" d="M0 3.529h5.334L11.686 0v14.666l-6.352-3.529H0V3.53Z" clip-rule="evenodd" />
        <g stroke="#202020" stroke-linecap="round" stroke-width="2">
          <path d="M15.707 3.833v7M20 1v13" />
        </g>
        <g stroke="#202020" stroke-linecap="round" stroke-width="2">
          <path d="m14 4 7.071 7.071M21.297 4l-7.07 7.071" />
        </g>
      </svg>
    </span>
    <span v-else-if="icon === 'close'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 26 26">
        <path stroke="#202021" stroke-linecap="round" stroke-width="3.591" d="M23.904 2.482 2.36 24.025" />
        <path stroke="#202020" stroke-linecap="round" stroke-width="3.591" d="m2.36 2.482 21.544 21.543" />
      </svg>
    </span>
    <span v-else-if="icon === 'menu'" class="nuxt-icon nuxt-icon--fill SingleControlsComponent__icon" :class="`SingleControlsComponent__icon--bg--${iconColor || 'dark-grey'}`">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 25 19">
        <rect width="25" height="3" fill="#202020" rx="1.5" />
        <rect width="25" height="3" y="8" fill="#202020" rx="1.5" />
        <rect width="25" height="3" y="16" fill="#202020" rx="1.5" />
      </svg>
    </span>
    <div v-else>Icon not found</div>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, required: true },
  iconColor: { type: String, default: 'dark-grey' },
  backgroundColor: { type: String, default: 'yellow' },
  rotate: { type: String, default: '0deg' },
});
</script>
