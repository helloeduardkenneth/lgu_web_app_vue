<template>
  <div class="p-6">
    <h2 class="text-lg font-bold mb-4">Dynamic Theme Color Example</h2>
    
    <div class="space-y-4">
      <div class="p-4 rounded-lg bg-lgu-primary text-white">
        This div uses the dynamic theme color via bg-lgu-primary
      </div>
      
      <div class="p-4 rounded-lg border-2 border-lgu-primary">
        This div has a border using the dynamic theme color via border-lgu-primary
      </div>
      
      <button class="px-4 py-2 rounded bg-lgu-primary text-white hover:opacity-90 transition-opacity">
        Button with theme color via bg-lgu-primary
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// This component demonstrates how to use the dynamic --lgu-primary CSS variable
// The theme color is set in the layout via useGetSiteLinks and useThemeColor composable
</script>