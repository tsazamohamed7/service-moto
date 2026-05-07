<template>
  <header class="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
    <div class="flex items-center gap-4">
      <span class="text-xs font-mono text-slate-500 uppercase tracking-widest">{{ $route.name }}</span>
    </div>
    
    <div class="flex items-center gap-4">
      <div class="text-right">
        <p class="text-xs font-bold text-white">Azam Mohamed</p>
        <p class="text-[10px] text-red-500">System Admin</p>
      </div>
      <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 to-slate-800 border border-slate-700 flex items-center justify-center">
        AM
      </div>
    </div>
  </header>
</template>