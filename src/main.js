import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
import "tailwindcss";

document.querySelector('#app').innerHTML = `
<header class="bg-linear-to-r from-green-600 via-emerald-500 to-teal-500 p-4 flex items-center gap-1">

    <button id="btn-home" aria-label="Inicio" class="p-2 flex gap-1 rounded-lg text-black hover:bg-linear-to-r hover:from-purple-500 hover:to-sky-500 focus:outline-none focus:ring-2 focus:ring-purple-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span class="font-bold text-sm pt-1 text-gray-50">Inicio</span>
    </button>
    

</header>

<body>
    
    <aside id="menu" class="fixed inset-0 bg-green-200 z-50 h-screen w-64 shadow-xl transform -translate-x-full transition-transform duration-300 flex flex-col">
        
    </aside>

</body>
`

setupCounter(document.querySelector('#counter'))
