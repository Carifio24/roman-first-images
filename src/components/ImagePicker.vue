<script setup lang="ts">

const props = defineProps<{
  labels: string[];
  imageUrls?: string[];
}>();

const emit = defineEmits<{
  select: [index: number];
}>();

function getUrl(index: number) {
  const defaultUrl = `https://picsum.photos/id/${(index+1)*100}/500`;
  if (props.imageUrls === undefined || index > (props.imageUrls.length - 1)) {
    return defaultUrl;
  }
  return props.imageUrls[index];
}

</script>

<template>
  <div class="image-picker">
    <button
      v-for="(label, index) in labels"
      :key="index"
      :class="['image-picker-button', `div${index+1}`]"
      :style="{
        '--image-url': `url(${getUrl(index)})`
      }"
      @click="emit('select', index)"
    >
      <span>{{ label }}</span>
    </button>
  </div>
</template>

<!-- can't use less when using / / in grid -->
<style scoped>

/* grid generated with 
https://cssgrid-generator.netlify.app/
using a 4 column by 6 row grid
*/
.image-picker {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(6, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
}

/* these count left to right, top to bottom */
.div1 { grid-area: 1 / 1 / 4 / 3; }
.div2 { grid-area: 1 / 3 / 3 / 5; }
.div3 { grid-area: 4 / 1 / 5 / 3; }
.div4 { grid-area: 3 / 3 / 5 / 5; }
.div5 { grid-area: 5 / 1 / 7 / 3; }
.div6 { grid-area: 5 / 3 / 7 / 5; }

/* begin customization */
.image-picker {
  background-color: transparent;
  backdrop-filter: blur(5px);
  height: 80vh;
}


button.image-picker-button {
  display: block; 
  height: auto;
  
  text-align: center;
  font-size: 2rem;
  font-weight: bold;

  
  background-image: var(--image-url);
  background-size: cover;
  background-position: center;
  
  --bw: 6px;
  --bc: black;
  border: var(--bw) solid var(--bc);
}

.image-picker-button > span {
  color: white;
  width: 100%;
  display: block;
  backdrop-filter: brightness(0.5);
}


.image-picker-button.div1 {
  --bc: #2657AF;
}

.image-picker-button.div2 {
  --bc: #7CF6DF;
}

.image-picker-button.div3 {
  --bc: #B8A0EC;
}

.image-picker-button.div4 {
  --bc: #7EE586;
}

.image-picker-button.div5 {
  --bc: #FF8B25;
}

.image-picker-button.div6 {
  --bc: #FFE46D;
}
</style>