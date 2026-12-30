const showcaseTabs = {
  General: [
    {
      group: "GAMING",
      items: [
        { title: "Disable Game DVR & Game Bar", desc: "Turns off Game DVR and Game Bar background recording, removing its CPU and GPU overhead. Also disables Presence Writer.", on: true },
        { title: "Optimize Windows Game Mode", desc: "Prioritizes active game processes in the thread scheduler and suppresses background Windows Update installs.", on: false },
        { title: "Disable Mouse Acceleration", desc: "Disables Enhance Pointer Precision and applies a linear 1:1 SmoothMouse curve so mouse movement maps 1:1 to cursor travel.", on: true },
        { title: "Enable Hardware GPU Scheduling", desc: "Enables Hardware-Accelerated GPU Scheduling (WDDM 2.7+). Reduces render-queue latency by letting the GPU manage its own VRAM scheduling.", on: true }
      ]
    },
    {
      group: "UPDATES",
      items: [
        { title: "Disable Driver Installation via Windows Update", desc: "Stops Windows Update from clobbering manually-installed GPU/audio drivers with generic cumulative versions.", on: true },
        { title: "Disable Automatic Windows Updates", desc: "Pauses automatic background update downloads. Updates only install when you manually trigger a check.", on: false }
      ]
    },
    {
      group: "RESPONSIVENESS & TOOLKIT",
      items: [
        { title: "Remove Menu Show Delay", desc: "Sets menu show delay to zero. Context menus and tooltips appear instantly instead of after ~400ms.", on: false },
        { title: "Disable Audio Ducking", desc: "Prevents Windows from lowering game volume by 80% whenever Discord or voice communication is detected.", on: true },
        { title: "Disable UAC Secure Desktop Dimming", desc: "Keeps UAC active while removing the 400ms DWM black-screen freeze on elevation prompts.", on: false }
      ]
    }
  ],
  "OS Playbook": [
    {
      group: "BUILT-IN PLAYBOOK STAGES",
      items: [
        { title: "Apply 4am Low-Latency Kernel, Power & Network Stack", desc: "Deploys hardware-aware scheduler quantums, BCD TSC timers, PCIe MSI interrupts, and NIC low-latency parameters.", on: true },
        { title: "Remove 22+ Windows Consumer Bloatware AppX Packages", desc: "Strips Clipchamp, Bing News/Weather, Solitaire, Feedback Hub, and Copilot while keeping Microsoft Store & Winget intact.", on: true },
        { title: "Disable Hidden Telemetry Scheduled Tasks", desc: "Disables Compatibility Appraiser, CEIP Consolidator, UsbCeip, ProgramDataUpdater, and WinSAT background tasks.", on: true },
        { title: "Apply 4am OS OEM Identity, 4K Wallpaper & Desktop Toolbox", desc: "Sets Windows System Info to '4am OS' and deploys the 4am OS utility folder onto the Desktop.", on: true }
      ]
    }
  ],
  "CPU Service": [
    {
      group: "CORE CONTAINMENT & PER-GAME RULES",
      items: [
        { title: "Background Process E-Core / Rear-Thread Containment", desc: "Automatically pins Discord, Chrome, Edge, Spotify, and SteamWebHelper to rear threads so Core 0 and P-Cores stay 100% free.", on: true },
        { title: "Counter-Strike 2 (cs2.exe)", desc: "Kernel IFEO PerfOptions -> High CPU Priority + High I/O Priority (100% VAC / FACEIT safe).", on: true },
        { title: "VALORANT (VALORANT-Win64-Shipping.exe)", desc: "Kernel IFEO PerfOptions -> High CPU Priority + High I/O Priority (100% Riot Vanguard safe).", on: true },
        { title: "Fortnite (FortniteClient-Win64-Shipping.exe)", desc: "Kernel IFEO PerfOptions -> High CPU Priority + High I/O Priority (100% EAC safe).", on: false }
      ]
    }
  ],
  Privacy: [
    {
      group: "TELEMETRY & AI",
      items: [
        { title: "Disable OS Telemetry & Data Collection", desc: "Sets AllowTelemetry to 0 and halts background diagnostic uploads.", on: true },
        { title: "Disable UWP Background Apps", desc: "Prevents unused Microsoft Store applications from running silently in the background.", on: true },
        { title: "Disable Bing Start Search, Copilot & Win11 Recall AI", desc: "Keeps Start Menu search 100% local, kills msedgewebview2.exe bloat, and disables Windows 11 Recall snapshots.", on: true }
      ]
    }
  ],
  Power: [
    {
      group: "POWER SCHEME & BUS",
      items: [
        { title: "Enable 4am Low-Latency Power Plan", desc: "Unlocks Ultimate Performance base with 100% Min/Max CPU state and 0% Energy Performance Preference.", on: true },
        { title: "Disable CPU Core Parking (CPMINCORES = 100%)", desc: "Keeps 100% of CPU cores active to eliminate core wake-up stutters in combat.", on: true },
        { title: "Disable NVMe, USB & PCIe ASPM Power Saving", desc: "Prevents bus sleep latency on 8KHz gaming mice, audio interfaces, GPUs, and NVMe SSDs.", on: true },
        { title: "Disable Processor Idle States (C0 Lock)", desc: "Forces 0ns wakeup permanent C0 state (Desktop cooling only; bypassed on laptops).", on: false }
      ]
    }
  ],
  Network: [
    {
      group: "ADAPTER & PACKETS",
      items: [
        { title: "Disable Network Throttling & MMCSS Reservation", desc: "Sets NetworkThrottlingIndex = FFFFFFFF and SystemResponsiveness = 0%.", on: true },
        { title: "Disable Nagle's Algorithm (TcpNoDelay = 1)", desc: "Disables TCP packet coalescing directly on your detected active network interface GUID.", on: true },
        { title: "Disable NIC Interrupt Moderation, Flow Control & EEE", desc: "Eliminates driver packet batching and Green-Ethernet micro-stalls on Gigabit/2.5GbE LAN controllers.", on: true }
      ]
    }
  ],
  Advanced: [
    {
      group: "KERNEL & MEMORY",
      items: [
        { title: "Win32PrioritySeparation Foreground Quantum (0x26)", desc: "Short, variable thread quantums with maximum foreground boost for active game windows.", on: true },
        { title: "Disable Kernel Dynamic Tick & Force Enhanced TSC", desc: "Prevents idle kernel timer stops and removes slow OS-HPET overrides from BCD.", on: true },
        { title: "Optimize 8KHz HID DataQueueSize (28)", desc: "Reduces mouclass/kbdclass kernel ring buffer latency while staying drop-free up to 8000Hz polling.", on: false }
      ]
    }
  ],
  NVIDIA: [
    {
      group: "INTERRUPTS & CLOCKS",
      items: [
        { title: "Enable GPU Message Signaled Interrupts (MSI-Mode)", desc: "Switches your detected PCIe GPU from shared legacy line IRQs to direct MSI interrupts.", on: true },
        { title: "Set GPU Interrupt Priority to High", desc: "Prioritizes graphics interrupts in the Windows kernel (DevicePriority = 3).", on: true },
        { title: "Disable Dynamic P-State (Force P0 Boost Clock)", desc: "Prevents GPU downclocking mid-match in CPU-bound esports titles.", on: false }
      ]
    }
  ],
  Mitigations: [
    {
      group: "VIRTUALIZATION & CPU",
      items: [
        { title: "Disable VBS & Memory Integrity (Core Isolation)", desc: "Removes Hypervisor Code Integrity overhead for +5% to +12% 1% Low FPS (Note: keep OFF if required by Riot Vanguard).", on: false },
        { title: "Disable Spectre & Meltdown CPU Mitigations", desc: "Bypasses kernel side-channel syscall mitigations on dedicated gaming rigs.", on: false }
      ]
    }
  ],
  Services: [
    {
      group: "WINDOWS SERVICES",
      items: [
        { title: "Disable SysMain (Superfetch) & DiagTrack", desc: "Stops background memory compression, SSD preloading, and diagnostic tracking services.", on: true },
        { title: "Disable MapsBroker, Geolocation & Error Reporting", desc: "Disables unused background location, offline maps, and crash-dump services.", on: true },
        { title: "Disable Print Spooler / Bluetooth / Xbox Services", desc: "Individually toggleable peripheral services depending on your setup.", on: false }
      ]
    }
  ]
};

const guideReference = [
  {
    title: "OS Playbook & Drift Repair",
    desc: "Die eingebaute Playbook-Engine verwandelt eine originale Windows 10 oder 11 Installation ohne Custom-ISO in 4am OS und überwacht alle Einstellungen dauerhaft gegen Windows-Update-Drifts.",
    rows: [
      ["Built-in Playbook Engine & .apbx", "Ausführung direkt in 4am.exe mit Live-Progress, Abbruch-Funktion und Stable/Beta-Channel – plus eigenständiges 4am-OS.apbx Paket."],
      ["Consumer AppX & Scheduled Tasks Debloat", "Entfernt über 22 vorinstallierte Bloatware-Apps und Telemetrie-Aufgaben, während Microsoft Store, Xbox Identity und Winget erhalten bleiben."],
      ["Settings Drift Detection & Repair", "Erkennt automatisch nach Windows-Updates zurückgesetzte Tweaks und repariert sie mit einem Klick."]
    ]
  },
  {
    title: "4am CpuService",
    desc: "Intelligente CPU-Kern-Isolierung für Hintergrundprogramme sowie persistente Kernel-Prioritätsregeln für deine Spiele.",
    rows: [
      ["Background Core Containment", "Pinnt Discord, Browser, Spotify und Launcher-WebHelper automatisch auf die hinteren Threads / E-Cores (BelowNormal)."],
      ["Per-Game Kernel PerfOptions", "Setzt High CPU & High I/O Priority über native Windows IFEO PerfOptions (100% kompatibel mit Vanguard, FACEIT AC und EAC)."]
    ]
  },
  {
    title: "General, Privacy & Toolkit",
    desc: "Granulare Steuerung wichtiger Windows-Komponenten ohne permanente Systemschäden.",
    rows: [
      ["Gaming & Input", "Game DVR & Presence Writer Off, HAGS, Windowed Flip-Model, lineare 1:1 Mauskurve und 0-Delay Tastatur."],
      ["Updates & Toolkit Controls", "WU Treiber-Überschreibung blockieren, manuelle Updates, Audio-Ducking Off, UAC ohne Blackscreen-Dimming, 5% Defender-Scan-Limit und Toast-Blocker."]
    ]
  },
  {
    title: "Power, Network & Advanced",
    desc: "Tiefes Kernel-, Energie- und Netzwerktreiber-Tuning mit Live-Abfrage der echten Systemwerte.",
    rows: [
      ["4am Low-Latency Power Scheme", "Ultimate-Performance-Basis (EPP=0%, 100% Core Unparking, NVMe Idle=0ms, USB Suspend Off, PCIe ASPM Off)."],
      ["NIC & TCP Stack", "NetworkThrottlingIndex=FFFFFFFF, Nagle's Algorithmus Off, Interrupt Moderation=0, EEE/FlowControl Off, QoS 0% & Multi-Core RSS."],
      ["Kernel & BCD Timers", "Win32PrioritySeparation (0x26), Dynamic Tick Off, Enhanced Hardware TSC Sync, 8KHz HID Queue (28), SVCHOST & NTFS."]
    ]
  },
  {
    title: "NVIDIA, Radeon, BIOS & Profiles",
    desc: "Grafikkarten-Interrupts, Live-SMBIOS-Prüfung, Systembereinigung und 1-Klick-Rollback.",
    rows: [
      ["NVIDIA & Radeon Tabs", "PCIe MSI-Mode, High IRQ Priority, HDCP Off, Preemption Off, NVIDIA P0-Lock, AMD ULPS Off und DWM MPO Fix."],
      ["BIOS, Cleanup & Profiles", "Live XMP/EXPO RAM-Takt & ReBAR-Check, Reboot-to-UEFI, All-Time Cleanup Tracker sowie geschützte Baseline-JSON-Profile."]
    ]
  }
];

function initShowcase() {
  let currentTab = "General";
  const tabBtns = document.querySelectorAll(".uw-tab");
  const groupsEl = document.getElementById("uwGroupsContainer");
  const appliedEl = document.getElementById("uwAppliedNum");
  const totalEl = document.getElementById("uwTotalLabel");
  const pillEl = document.getElementById("uwNotAppliedPill");
  const fillEl = document.getElementById("uwProgFill");
  const floatWrap = document.getElementById("uwFloatingWrap");
  const floatTxt = document.getElementById("uwFloatingText");

  function render() {
    const groups = showcaseTabs[currentTab] || [];
    let total = 0;
    let applied = 0;
    groups.forEach((g) =>
      g.items.forEach((it) => {
        total++;
        if (it.on) applied++;
      })
    );
    const notApplied = total - applied;

    appliedEl.textContent = applied;
    totalEl.textContent = ` of ${total} applied`;
    pillEl.textContent = `${notApplied} not applied`;
    fillEl.style.width = total > 0 ? `${Math.round((applied / total) * 100)}%` : "0%";

    if (notApplied > 0) {
      floatWrap.style.display = "flex";
      floatTxt.textContent = `${notApplied} tweaks not applied below`;
    } else {
      floatWrap.style.display = "none";
    }

    groupsEl.innerHTML = "";
    groups.forEach((grp) => {
      const card = document.createElement("div");
      card.className = "uw-group-card";
      const header = document.createElement("div");
      header.className = "uw-group-header";
      header.textContent = grp.group;
      card.appendChild(header);

      grp.items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "uw-row";
        row.innerHTML = `
          <div>
            <div class="uw-row-title">${item.title}</div>
            <div class="uw-row-desc">${item.desc}</div>
          </div>
          <div class="pill-switch ${item.on ? "on" : ""}"></div>
        `;
        row.querySelector(".pill-switch").addEventListener("click", () => {
          item.on = !item.on;
          render();
        });
        card.appendChild(row);
      });

      groupsEl.appendChild(card);
    });
  }

  tabBtns.forEach((b) => {
    b.addEventListener("click", () => {
      tabBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      currentTab = b.dataset.tab;
      render();
    });
  });

  render();
}

function initGuide() {
  const tabsEl = document.getElementById("guideTabs");
  const panelEl = document.getElementById("guidePanel");
  let idx = 0;

  function draw() {
    tabsEl.innerHTML = "";
    guideReference.forEach((g, i) => {
      const btn = document.createElement("button");
      btn.className = "g-tab" + (i === idx ? " active" : "");
      btn.textContent = g.title;
      btn.addEventListener("click", () => {
        idx = i;
        draw();
      });
      tabsEl.appendChild(btn);
    });

    const cur = guideReference[idx];
    panelEl.innerHTML = `
      <h3>${cur.title}</h3>
      <p>${cur.desc}</p>
      <div class="guide-list">
        ${cur.rows.map((r) => `<div class="guide-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join("")}
      </div>
    `;
  }

  draw();
}

async function loadMeta() {
  try {
    const res = await fetch("downloads/release-meta.json", { cache: "no-store" });
    if (!res.ok) return;
    const m = await res.json();
    document.getElementById("verText").textContent = `v${m.version}`;
    document.getElementById("exeMetaLabel").textContent = `v${m.version} · ${m.sizeKb} KB · Windows 10/11 x64`;
    document.getElementById("shaText").textContent = m.sha256;
  } catch {}
}

document.addEventListener("DOMContentLoaded", () => {
  initShowcase();
  initGuide();
  loadMeta();
});
