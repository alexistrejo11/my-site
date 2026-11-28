# Boot sequence

When you press power, **electricity reaches the motherboard** and a coordinated sequence starts that ends in a running operating system. The same *idea* appears on PCs, phones, TVs, and embedded boards — details differ, but the layers rhyme.

## 1. Power reaches the board

Current from the PSU or battery energizes regulators and clocks. Signals are ultimately **[[Bit|bits]]** — patterns of high/low levels interpreted as zeros and ones.

## 2. Firmware runs first

A motherboard **executes startup code** from firmware:

- On many PCs: **[[UEFI]]** (modern) or legacy **[[BIOS]]**.
- On many **Android** phones: a chain starting from a **Primary Bootloader (PBL)** stage (vendor-specific).
- On **iPhone**: **Secure ROM** then **iBoot** stages (Apple-specific, high assurance).

Firmware is responsible for **early hardware setup** and for locating the **next stage** of boot software.

## 3. POST: “does the machine look sane?”

**POST** (Power-On Self Test) checks critical hardware: display path, keyboard, storage controllers, RAM subsets, and more. Odd beeps or diagnostic LEDs often map to **POST failure codes** (vendor-specific).

If POST succeeds, firmware looks for a **bootloader** on a configured device (internal storage, USB, PXE, etc.).

## 4. Loading the OS begins

Firmware reads a bootloader image from **nonvolatile storage** (SSD, eMMC, SPI flash). That loader understands how to fetch the **OS kernel** and hand it control.

## 5. The CPU executes the kernel

The **[[Kernel]]** is the OS core: it manages memory, processes, devices (through drivers), and security boundaries. User sessions, windowing, and **[[Operating_System_Overview|higher-level OS services]]** start after the kernel brings up enough hardware.

## 6. Userspace, login, and drivers

After the kernel initializes subsystems, userspace starts **daemons** and **login** flows. **Drivers** teach the OS how to talk to specific GPUs, NICs, trackpads, and sensors. **Pixels** on screen are ultimately memory buffers interpreted by display hardware.

## Mental model

**Firmware → bootloader → kernel → drivers/userspace.**  
If you debug boot issues, identify **which stage** fails: power, firmware settings, disk visibility, loader signature policy, kernel panic, or driver init.

## Related notes

- [[UEFI]] / [[BIOS]]
- [[CPU]] — executes the instructions at each stage
- [[Memory_Storage_Filesystems_and_Paths]] — where boot artifacts live on disk
- [[Operating_System_Overview]] — what the OS does once it is alive
