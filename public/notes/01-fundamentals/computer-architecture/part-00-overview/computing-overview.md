# Computing overview

This folder explains how modern devices work from **signals and bits** up to **networks and operating systems**. The goal is a compact mental model for studying [[02_Languages/Python/Master_Index|programming]] and systems work without drowning in vendor detail.

## How the pieces connect

1. **Information** is represented as [[Bit|bits]] and [[Byte|bytes]].
2. **Hardware** ([[Electronic_Circuits]], [[CPU]], [[SoC_and_GPU]]) manipulates those representations using electricity and logic.
3. **Firmware** ([[BIOS]], [[UEFI]]) runs first and hands control to the OS via the [[Boot_Sequence]].
4. **Networks** ([[00_How_the_Internet_Works]], [[01_Fundamentals/Networking/Protocols/DNS]], [[IP_Addresses_and_Protocols]]) route packets between machines using addresses and names.
5. **Storage** ([[Memory_Storage_Filesystems_and_Paths]]) explains RAM, disks, filesystems, and why “delete” is not always instant erasure.
6. **Operating systems** ([[Operating_System_Overview]], [[Kernel]], [[macOS]]) schedule work, isolate programs, and expose hardware through drivers and APIs.

## Suggested reading order

| Order | Topic | Starting note |
|------:|-------|-----------------|
| 1 | Data representation | [[Bit]] → [[Byte]] |
| 2 | Core hardware | [[Electronic_Circuits]] → [[CPU]] |
| 3 | Boot | [[Boot_Sequence]] with [[UEFI]] / [[BIOS]] |
| 4 | Networking | [[IP_Addresses_and_Protocols]] → [[01_Fundamentals/Networking/Protocols/DNS]] → [[00_How_the_Internet_Works]] |
| 5 | Storage and OS | [[Memory_Storage_Filesystems_and_Paths]] → [[Operating_System_Overview]] → [[Kernel]] |

Return to the table of contents: [[Computing_Master_Index]].
