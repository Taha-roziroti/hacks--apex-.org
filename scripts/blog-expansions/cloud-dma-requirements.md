## Reading the requirements block holistically

Cloud DMA publishes Windows, firmware, memory and internet requirements as a single system story. Missing one element—like leaving virtualization disabled—can block Hyper-V role enablement even if RAM and OS versions are correct. Print the checklist from this article and mark each line before you allocate install time with your team.

## Windows editions and Hyper-V role

Windows 10 and Windows 11 64-bit are baseline OS requirements. Hyper-V role availability depends on edition; the listing recommends Windows Pro, Enterprise or Education and points readers to installer notes for other editions. If you run Home edition, resolve that mismatch before purchase rather than mid-install.

Document build numbers after major Windows updates. Microsoft sometimes relocates security toggles between menus; your internal runbook should link to official docs as well as this catalog summary.

## Security features: HVCI, Core Isolation, TPM, Secure Boot

These settings also appear on the CS2 FACEIT and HWID listings. They are part of a consistent baseline across CS Hacks infrastructure and combat products:

- **HVCI** helps enforce memory integrity policies compatible with modern kernels.
- **Core Isolation** reduces attack surface for virtualization-based security features.
- **TPM** stores measurements used by secure boot chains.
- **Secure Boot** validates bootloader signatures before the OS hands off to Hyper-V.

Use the [CS2 Windows compatibility guide](/blog/cs2-windows-compatibility/) to see how the same list applies outside Cloud DMA.

## CPU virtualization technologies

Intel VT-x and AMD-V must be enabled in firmware. Laptop gamers should plug into power before toggling firmware settings—some OEMs hide advanced menus on battery. Workstation builders should update motherboard firmware cautiously, noting version numbers in case rollback is required.

## Memory planning

Minimum 8 GB system RAM is listed, with 16 GB recommended. Hyper-V carves memory for the guest environment; starving the host OS causes stutter in both Windows and CS2. If you stream locally while testing, bias toward 32 GB hardware even though it exceeds the published minimum.

## Internet and activation

Stable broadband underpins activation and ongoing service connectivity. Metered mobile hotspots are poor choices for provisioning week. Schedule installs when you can keep the machine online for extended verification without sleep interrupts.

## Companion stack budgeting

GREENWARD, Static Server and AWS are mandatory catalog companions. Budget time to read each listing and provision credentials before declaring Cloud DMA complete. Networking issues during AWS steps are common support topics—capture logs and timestamps when opening tickets.

## Requirements verification worksheet

| Item | Pass | Notes |
| --- | --- | --- |
| Windows 10/11 64-bit | ☐ | Build number |
| HVCI enabled | ☐ | |
| Core Isolation enabled | ☐ | |
| TPM enabled | ☐ | |
| Secure Boot enabled | ☐ | |
| VT-x/AMD-V on | ☐ | Screenshot in UEFI |
| RAM ≥ 8 GB (16 GB rec.) | ☐ | |
| Broadband available | ☐ | |
| Companion products reviewed | ☐ | |

## After requirements pass

Proceed to [Cloud DMA Hyper-V explained](/blog/cloud-dma-hyper-v/) for provisioning narrative, then keep the [product page](/cloud-dma/) open for checkout and access options.
