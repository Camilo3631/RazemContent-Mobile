<template>
   <div class="w-full flex flex-col bg-salte-800 text-white min-h-[600px]">
    <Navbar/>
    <main>
      <slot/>
    </main>
    <Footer/>
   </div>
</template>

<script setup lang="ts">
import Navbar from '@/Components/Navbar.vue'
import Footer from '@/Components/Footer.vue'
</script>
