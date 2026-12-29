## Cloud DMA as infrastructure, not a match toggle

Cloud DMA is catalogued separately from the CS2 FACEIT build because it describes environment provisioning—not individual Aimbot sliders. The listing positions Cloud DMA around a single gaming PC running a Hyper-V-based virtual environment installed by the product installer. Activation completes through an encrypted service link described on the [Cloud DMA page](/cloud-dma/).

Teams often assign Cloud DMA reading to a technical lead while aim trainers focus on the FACEIT modules. Both roles still need a shared vocabulary so support tickets stay precise.

## Hyper-V role in the single-PC model

Hyper-V is Microsoft’s hypervisor. The Cloud DMA product uses it to host the documented virtual environment on the same Windows machine that runs games. That differs from legacy two-PC DMA talk you may see in older forum posts elsewhere on the internet. Anchor your setup expectations to CS Hacks copy: one PC, installer-driven provisioning, firmware virtualization enabled.

Before install, verify CPU virtualization (Intel VT-x or AMD-V) is enabled in UEFI. Without it, Hyper-V cannot launch the partition set the installer expects.

## Installer flow at a high level

While exact UI steps live in the product interface, the catalog describes this sequence:

1. Prepare Windows 10 or Windows 11 64-bit with recommended RAM (16 GB listed as recommended).
2. Enable required security features—HVCI, Core Isolation, TPM, Secure Boot—matching the DMA requirements article.
3. Run the Cloud DMA installer to create the Hyper-V environment locally.
4. Follow the encrypted service link steps for activation.
5. Validate connectivity and review companion products GREENWARD, Static Server and AWS before production use.

Log timestamps and installer version numbers in your internal runbook. Patch days for Windows or firmware may require rerunning verification even if game patches are quiet.

## Companion products GREENWARD, Static Server and AWS

The Cloud DMA page lists three additional required products. They are not cosmetic add-ons; the catalog calls them out as part of the supported stack. Review each listing for availability, pricing and access length before you budget time for Hyper-V provisioning.

Static Server and AWS are distinct entries—do not conflate them when opening support tickets. Include which component fails (activation, networking, virtualization) to speed up review.

## Relationship to CS2 FACEIT Misc note

The FACEIT product references Cloud DMA under Misc because some supported configurations expect the infrastructure layer to be present. That cross-link does not merge the products in checkout. Purchase and document them separately, then track requirements in the same spreadsheet you use for CS2 config backups.

## Hyper-V troubleshooting themes

| Symptom | Likely area | First check |
| --- | --- | --- |
| Installer cannot enable Hyper-V | Windows edition | Pro/Enterprise/Education recommendation |
| VM fails to boot | Firmware virtualization | VT-x/AMD-V |
| Activation loop | Network | Broadband stability requirement |
| Performance stutter | RAM | 16 GB recommended |

## Security posture during provisioning

Hyper-V and core isolation features can interact with other security software. Document exceptions you grant during install week, then tighten policies once activation succeeds. Never disable Secure Boot or TPM casually to “make things work”—the product listing expects them enabled for supported paths.

## Further reading

- [Cloud DMA requirements breakdown](/blog/cloud-dma-requirements/)
- [CS2 Windows settings overlap](/blog/cs2-windows-compatibility/)
- [Cloud DMA product page](/cloud-dma/)
