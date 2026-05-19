# Beryl-AX Pineapple UI

This project is a Next.js application designed to run on a GL.iNet Beryl-AX (or similar OpenWRT-based router), replicating the core capabilities of a WiFi Pineapple Nano.

## Streamlined Architecture
Instead of 45 fragmented modules that require massive storage and heavy dependencies, we've organized the tools into a user-friendly, categorized pentesting workflow:
- **Dashboard**: View system health and connected DHCP clients.
- **Reconnaissance**: Scan nearby WiFi networks (via `iw`) and discover hosts (via `nmap`).
- **Rogue AP**: Broadcast custom or open SSIDs (via `hostapd`) and deploy captive portals (via `iptables` redirection). Includes **SSID Pool** management and **SSID Harvesting** (listening for Probe Requests from clients and adding them to your pool).
- **Client Filtering**: Control which devices can connect to your honeypot using MAC address Whitelists and Blacklists.
- **Man in the Middle (MITM)**: Spoof DNS requests (via `dnsmasq`) and sniff raw traffic (via `tcpdump`).
- **Attacks**: Send deauthentication packets to disrupt target clients (via `aireplay-ng`).
- **Utilities**: Spoof MAC addresses and run speed tests.

By utilizing OpenWRT's built-in utilities (`dnsmasq`, `hostapd`, `iptables`, `iw`), we drastically reduce the reliance on heavy third-party packages.

## Architecture
The application is built with **Next.js 14** using the App Router. 
- **Global State**: Managed via `UiContext` for theme and session settings.
- **System Interaction**: The `/api/run` endpoint executes shell commands on the router.
- **Styling**: Tailwind CSS with full dark-mode support.
- **Testing**: Jest for unit/integration tests and Playwright for E2E flows.

For more details, see the [Implementation Plan](./docs/superpowers/plans/2026-05-19-full-pineapple-dashboard-plan.md).

## Features
- **Dashboard**: Real-time system health and network status widgets.
- **Clients**: Comprehensive table of connected devices with OS detection and blocking.
- **Recon**: WiFi network scanning and host discovery.
- **Rogue AP**: Advanced SSID management and captive portal deployment.
- **Attacks**: Integrated attack wizards (e.g., Deauthentication).
- **Logs**: Real-time log streaming via Server-Sent Events (SSE).
- **Settings**: Categorized system configuration (Network, Storage, etc.).

## Prerequisites
1. **Root Access:** SSH access to your Beryl-AX router.
2. **Storage:** An external USB drive or MicroSD card is recommended for running Node.js.
3. **Node.js:** Node.js must be installed on the router to run the Next.js application.

## Setup Instructions

### 1. Connect to your Router
Connect your computer to the Beryl-AX router and SSH into it:
```bash
ssh root@192.168.8.1
```

### 2. Run the Automated Setup
A comprehensive setup script has been provided to handle everything:
- Installing penetration testing tools (`nmap`, `tcpdump`, etc.)
- Installing **Node.js** and **NPM**.
- Automatically redirecting the **NPM Cache** to your external drive (preventing "No space left on device" errors).
- Installing application dependencies and building the project.

Run the following inside the project directory:
```bash
chmod +x setup.sh
./setup.sh
```
*Note: Ensure your router has an active internet connection to download the packages via opkg and npm.*

### 3. Start the Server
Once the setup script finishes, you can start the UI:
```bash
npm run start -- -p 8080
```
Open your web browser and navigate to `http://192.168.8.1:8080`.

## Security Warning
This application intentionally exposes a shell execution endpoint (`/api/run`) to control the underlying Linux system. **Do NOT expose port 8080 to the WAN (Internet).** It should only be accessible from the local LAN/WLAN interface of the router to prevent unauthorized remote code execution.

## Advanced: Installing Tools not in Repositories
If a tool (like `p0f`) is missing from the default GL.iNet/OpenWRT repositories, you can install it via **Entware**:
1. **Setup Entware:** [Follow the GL.iNet guide](https://docs.gl-inet.com/router/en/4/tutorials/entware/) to enable Entware on your external USB drive.
2. **Install via opkg-entware:** 
   ```bash
   opkg update
   opkg install p0f
   ```
Alternatively, you can download **Static Binaries** compiled for the `aarch64` or `mips` architecture (depending on your Beryl version) and place them in `/usr/bin/`.
