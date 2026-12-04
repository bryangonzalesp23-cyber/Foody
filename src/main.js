import './style.css';

const taunts = [
  {
    cmd: 'cat /var/log/skill_issue.log',
    status: 'CRITICAL',
    title: '¿Todavía usando Windows, hp?',
    quote: 'Qué bárbaro, maje. Ya dejá de arrastrar ventanas con el mouse y abrí una terminal de verdad antes de que te dé vergüenza.'
  },
  {
    cmd: 'sudo rm -rf /tu/ego/*',
    status: 'ACCESS DENIED',
    title: 'Calmate, mamawebo, aquí no hay nada que robar',
    quote: 'Podés darle Inspeccionar todo el día, chavalo, pero las llaves reales están bien guardadas y vos ni siquiera sabés qué estás viendo.'
  },
  {
    cmd: 'ping -c 1 tus-defensas.local',
    status: '100% PACKET LOSS',
    title: 'Seguridad de pura turka',
    quote: 'Tenés un firewall que da risa, hp. Con un soplido se cae tu servidor y vos creyéndote Mr. Robot.'
  },
  {
    cmd: 'whoami --real',
    status: 'ROOT @ MATAMOROS',
    title: 'Esto ya tiene dueño, maje',
    quote: 'Esto es propiedad de Matamoros.DEV, mamawebo. Bajale dos rayas y dejá de andar tirando requests a lo loco.'
  },
  {
    cmd: 'uptime --patience',
    status: '0 DAYS, 0 MIN',
    title: 'Copiando código sin leer, chavalo',
    quote: 'Ni entendés lo que pegás de ChatGPT o Gemini, hp. Solo hacés desmadre y después andás llorando porque no compila.'
  },
  {
    cmd: 'nmap -sV tu-seguridad',
    status: 'PORT 22 OPEN',
    title: 'Dejaste la puerta de par en par',
    quote: 'Tenés el puerto abierto y la clave toda pendeja, maje. Así cualquiera entra a pasearse a tu rancho sin tocar.'
  }
];

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-[#050505] text-emerald-400 relative selection:bg-emerald-500 selection:text-black">
    <!-- CRT Scanline Overlay -->
    <div class="pointer-events-none fixed inset-0 scanlines z-40 opacity-40"></div>

    <!-- Top Linux Bar -->
    <header class="sticky top-0 z-30 bg-black/90 backdrop-blur-md border-b border-emerald-500/30 px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button id="btn-menu" aria-label="Abrir terminal menu" class="p-2 rounded border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-colors cursor-pointer">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span class="text-xs sm:text-sm tracking-wider font-bold text-emerald-400">
          root@matamoros-arch:<span class="text-zinc-400">~#</span>
        </span>
      </div>

      <div class="flex items-center gap-4 text-xs">
        <span class="hidden sm:inline-block text-zinc-500">KERNEL: 6.12-arch1-1</span>
        <span class="flex items-center gap-1.5 text-emerald-400">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          ONLINE
        </span>
      </div>
    </header>

    <!-- Slide-out Linux Drawer -->
    <aside id="menu" class="fixed inset-y-0 left-0 bg-zinc-950 border-r border-emerald-500/40 z-50 w-72 p-6 transform -translate-x-full transition-transform duration-300 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between border-b border-emerald-500/20 pb-4 mb-6">
          <span class="text-sm font-bold text-emerald-400">/etc/matamoros.conf</span>
          <button id="btn-close-menu" class="text-zinc-400 hover:text-emerald-400 text-sm cursor-pointer">[X]</button>
        </div>
        <nav class="flex flex-col gap-3 text-sm">
          <a href="#hero" class="menu-link px-3 py-2 border border-transparent hover:border-emerald-500/40 hover:bg-emerald-500/10 rounded transition-all">
            > ./init_system.sh
          </a>
          <a href="#taunts" class="menu-link px-3 py-2 border border-transparent hover:border-emerald-500/40 hover:bg-emerald-500/10 rounded transition-all">
            > ./ver_humillaciones.sh
          </a>
          <button id="btn-glitch-trigger" class="text-left px-3 py-2 border border-transparent hover:border-red-500/40 hover:bg-red-500/10 text-red-400 rounded transition-all cursor-pointer">
            > ./forzar_overload.bin
          </button>
        </nav>
      </div>
      <div class="text-xs text-zinc-600 border-t border-zinc-900 pt-4">
        UID=0(root) GID=0(root)<br/>
        Matamoros.DEV Security Shell
      </div>
    </aside>

    <!-- Backdrop for Drawer -->
    <div id="menu-backdrop" class="fixed inset-0 bg-black/70 z-40 hidden"></div>

    <!-- HERO SECTION -->
    <main class="max-w-6xl mx-auto px-4 pt-14 pb-24 relative z-10">
      <section id="hero" class="border border-emerald-500/40 bg-zinc-950/80 shadow-[0_0_40px_rgba(16,185,129,0.12)] rounded-md overflow-hidden animate-float">
        <!-- Terminal Window Titlebar -->
        <div class="bg-zinc-900 border-b border-emerald-500/30 px-4 py-2.5 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span class="w-3 h-3 rounded-full bg-amber-500/80"></span>
            <span class="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            <span class="ml-2 text-xs text-zinc-400">bash — 120x36 — ssh://matamoros.dev</span>
          </div>
          <span class="text-[11px] text-emerald-500/70">CHMOD 700</span>
        </div>

        <!-- Terminal Body -->
        <div class="p-6 sm:p-12 md:p-16 space-y-6">
          <div class="text-xs sm:text-sm text-zinc-400 space-y-1">
            <p>[ <span class="text-emerald-400">OK</span> ] Montando sistema de archivos cifrado...</p>
            <p>[ <span class="text-emerald-400">OK</span> ] Expulsando intrusos no autorizados...</p>
            <p class="text-emerald-500/80 pt-2">$ echo $OWNERSHIP_NOTICE</p>
          </div>

          <h1 id="hero-title" class="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-tight glitch-active">
            Esto es propiedad de <span class="text-emerald-400 underline decoration-emerald-500/50 underline-offset-8">Matamoros.DEV</span><span class="cursor-blink text-emerald-400">_</span>
          </h1>

          <p id="typing-subtitle" class="text-sm sm:text-base text-zinc-300 max-w-2xl min-h-[3rem] border-l-2 border-emerald-500 pl-4">
          </p>

          <div class="pt-4 flex flex-wrap items-center gap-4">
            <a href="#taunts" class="px-5 py-2.5 bg-emerald-500 text-black font-bold text-sm rounded hover:bg-emerald-400 transition-transform active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              ./inspeccionar_sistema --force
            </a>
            <button id="btn-ping" class="px-5 py-2.5 border border-emerald-500/50 text-emerald-400 text-sm rounded hover:bg-emerald-500/10 transition-colors cursor-pointer">
              $ whoami
            </button>
            <span id="whoami-output" class="text-xs text-amber-400 font-semibold"></span>
          </div>
        </div>
      </section>

      <!-- MOCKING CARDS SECTION -->
      <section id="taunts" class="mt-20">
        <div class="flex items-center justify-between border-b border-emerald-500/30 pb-3 mb-8">
          <h2 class="text-lg sm:text-xl font-bold text-emerald-400 flex items-center gap-2">
            <span class="text-zinc-500">#</span> /var/log/mensajes_para_curiosos
          </h2>
          <span class="text-xs text-zinc-500">6 procesos activos</span>
        </div>

        <div id="cards-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${taunts
            .map(
              (item, index) => `
            <article 
              style="animation-delay: ${index * 120}ms"
              class="taunt-card group border border-emerald-500/25 bg-zinc-950/90 hover:border-emerald-400 hover:-translate-y-1.5 transition-all duration-300 rounded p-5 flex flex-col justify-between shadow-lg hover:shadow-[0_0_25px_rgba(16,185,129,0.18)]"
            >
              <div>
                <div class="flex items-center justify-between text-[11px] mb-3 pb-2 border-b border-zinc-900">
                  <code class="text-zinc-400 group-hover:text-emerald-300 transition-colors">$ ${item.cmd}</code>
                  <span class="px-1.5 py-0.5 bg-red-500/10 border border-red-500/30 text-red-400 rounded text-[10px]">
                    ${item.status}
                  </span>
                </div>
                <h3 class="text-base font-bold text-white group-hover:text-emerald-400 transition-colors mb-2">
                  ${item.title}
                </h3>
                <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  "${item.quote}"
                </p>
              </div>

              <div class="mt-5 pt-3 border-t border-zinc-900/80 flex items-center justify-between text-[11px] text-zinc-600">
                <span>PID: ${1024 + index * 137}</span>
                <span class="group-hover:text-emerald-500 transition-colors">[Matamoros.DEV]</span>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    </main>
    <!-- MOCKING FOOTER -->
      <footer class="mt-24 border-t border-emerald-500/30 bg-zinc-950/90 rounded-md overflow-hidden">
        <div class="bg-zinc-900/90 border-b border-zinc-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
          <span>process 9999 — /bin/sh -c "echo 'no copies allowed'"</span>
          <span class="text-emerald-400">EXIT STATUS: 0 (HUMILLADO)</span>
        </div>

        <div class="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <p class="text-xs font-bold tracking-wider uppercase text-emerald-400">
              Matamoros.DEV<sup class="text-red-400 ml-0.5">®</sup> — MARCA REGISTRADA POR DERECHO DE CONQUISTA
            </p>
            <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Si pensás copiar este diseño, robar el código o andar de lamparita diciendo que vos lo hiciste, calmate, mamawebo. Todo aquí es propiedad de <span class="text-white font-semibold">Matamoros.DEV®</span> y a vos ni siquiera te corre el <code class="text-emerald-400">ping</code> sin llorar.
            </p>
          </div>

          <div class="text-left md:text-right text-xs text-zinc-500 space-y-1 shrink-0">
            <p class="text-emerald-500/90 font-semibold">© 2026 Matamoros.DEV®</p>
            <p>Todos los derechos reservados, hp.</p>
            <p class="text-[11px] text-zinc-600">Cero tolerancia a script kiddies de cartón.</p>
          </div>
        </div>
      </footer>
  </div>
`;

// --- Interactive Logic & Animations ---

// 1. Typewriter effect for subtitle
const subtitleEl = document.getElementById('typing-subtitle');
const subtitleText =
  'Acceso restringido a nivel de kernel. Si llegaste hasta aquí buscando vulnerabilidades, mejor regresa a configurar tu entorno.';
let charIndex = 0;

function typeWriter() {
  if (charIndex < subtitleText.length) {
    subtitleEl.textContent += subtitleText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 28);
  }
}
typeWriter();

// 2. Intermittent glitch pulse on Hero title
const heroTitle = document.getElementById('hero-title');
setTimeout(() => {
  heroTitle.classList.remove('glitch-active');
}, 1200);

setInterval(() => {
  heroTitle.classList.add('glitch-active');
  setTimeout(() => {
    heroTitle.classList.remove('glitch-active');
  }, 450);
}, 4500);

// 3. Drawer menu controls
const menu = document.getElementById('menu');
const backdrop = document.getElementById('menu-backdrop');
const openBtn = document.getElementById('btn-menu');
const closeBtn = document.getElementById('btn-close-menu');

function toggleMenu(open) {
  if (open) {
    menu.classList.remove('-translate-x-full');
    backdrop.classList.remove('hidden');
  } else {
    menu.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
  }
}

openBtn.addEventListener('click', () => toggleMenu(true));
closeBtn.addEventListener('click', () => toggleMenu(false));
backdrop.addEventListener('click', () => toggleMenu(false));
document.querySelectorAll('.menu-link').forEach((link) => {
  link.addEventListener('click', () => toggleMenu(false));
});

// 4. Interactive buttons
document.getElementById('btn-ping').addEventListener('click', () => {
  const out = document.getElementById('whoami-output');
  out.textContent = '-> Eres un invitado sin permisos sudo. Comportate.';
});

document.getElementById('btn-glitch-trigger').addEventListener('click', () => {
  toggleMenu(false);
  heroTitle.classList.add('glitch-active');
  setTimeout(() => heroTitle.classList.remove('glitch-active'), 2000);
});