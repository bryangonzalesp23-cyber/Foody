import './style.css'
import '@fontsource/lora/400.css';
import '@fontsource/lora/600.css';
import '@fontsource/lora/700.css';
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import { setupMenu } from '../back/menu.js'
import { setupCounter } from './counter.js'
import "tailwindcss";


document.querySelector('#app').innerHTML = `
<header class="bg-linear-to-r from-yellow-400 to-green-500 p-4 flex items-center gap-1 z-60">

    <button id="btn-home" aria-label="Inicio" class="p-2 flex gap-1 rounded-lg text-black hover:bg-linear-to-r hover:from-purple-500 hover:to-sky-500 focus:outline-none">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span class="font-bold text-sm pt-1 text-gray-50">Inicio</span>
    </button>
    

</header>

<body>
    
    <aside id="menu" class="fixed top-18 inset-0 bg-green-200 z-50 h-screen w-60 shadow-xl transform -translate-x-full transition-transform duration-300 flex flex-col">
        
    </aside>

    <div class="flex flex-col gap-4 font-lora text-2xl border font-bold text-black border-sky-400 shadow-lg pl-3 pt-4 rounded-lg mt-16 ml-72 h-32 w-96 " >
        <span>Total de platos servidos de hoy </span>
        <span class="font-inter font-bold" > 500 </span>
    
    </div>

</body>
`
setupMenu()

setupCounter(document.querySelector('#counter'))

