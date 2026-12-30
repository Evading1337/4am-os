# 4am.gg — Custom Windows Playbook & Tweaking Suite

**Live Website & Interactive Preview:** [https://evading1337.github.io/4am-os/](https://evading1337.github.io/4am-os/)

**4am** transforms a standard Windows 10 or Windows 11 installation (Home & Pro) into a clean, low-latency gaming environment — without requiring modified third-party Windows ISOs.

---

## Direct Downloads (Latest Release `v1.0.4`)

- **[Download 4am.exe (Installer, Toolkit & Built-in Playbook Engine)](https://github.com/Evading1337/4am-os/releases/latest/download/4am.exe)** — Standalone 64-bit Windows executable (~274 KB, zero external dependencies).
- **[Download 4am-OS.apbx (Standalone Playbook Archive)](https://github.com/Evading1337/4am-os/releases/latest/download/4am-OS.apbx)** — Playbook configuration package.

---

## Core Architecture

- **Built-in Playbook Engine:** Executes the complete `4am OS` transformation directly on stock Windows 10 & 11 with live progress, cancellation support, AppX consumer debloating (preserving Microsoft Store & `winget`), telemetry task removal, `4am OS` system identity, and Desktop toolbox setup.
- **Settings Drift Detection & 1-Click Repair:** Automatically detects if a cumulative Windows Update reverts services or registry policies and restores your target state in one click.
- **4am CpuService:** Automatically isolates background processes (*Discord, Chrome, Edge, Spotify, SteamWebHelper*) onto rear threads / E-Cores while applying native Windows Kernel `IFEO PerfOptions` (`High CPU` & `High I/O Priority`) for games — 100% compatible with Riot Vanguard, FACEIT AC, and EasyAntiCheat.
- **84 Granular Live Controls:** Real-time hardware & kernel state synchronization (`powercfg`, `bcdedit`, `netsh`, PCIe MSI interrupts, SVCHOST service group consolidation, NIC driver properties) with automatic baseline backup and one-click rollback.

---

## Quick Start

1. Download **`4am.exe`** from the [Latest Release](https://github.com/Evading1337/4am-os/releases/latest).
2. Run **`4am.exe`** and accept the Administrator prompt.
3. Create a Restore Point under **Profiles**, then run **OS Playbook** (or toggle individual settings across the 10 categorized tabs) and reboot once.
