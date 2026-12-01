/**
 * What the guest printed, verbatim, in a real session (scripts/probe.mjs, the same createKernel
 * and spawn calls as api/play.js): the first lines of the kernel log, and Doom's own start-up.
 */
export const DMESG: readonly string[] = [
  "[    0.000000] Linux version 7.3.4+ (unkernel@unkernel) (Ubuntu clang version 22.1.8 (++20260714014902+ca7933e47d3a-1~exp1~20260714135019.80), LLD 22.1.8 (https://github.com/llvm/llvm-project.git 7e959b5dadcfdde3162f33655eb8ee05d0817873)) #603f80190af8 Mon Nov 30 11:42:45 UTC 2026",
  "[    0.000000] random: crng init done",
  "[    0.000000] Zone ranges:",
  "[    0.000000]   Normal   [mem 0x0000000000010000-0x000000007fffffff]",
  "[    0.000000] Movable zone start for each node",
  "[    0.000000] Early memory node ranges",
  "[    0.000000]   node   0: [mem 0x0000000000010000-0x000000007fffffff]",
  "[    0.000000] Initmem setup node 0 [mem 0x0000000000010000-0x000000007fffffff]",
  "[    0.000000] On node 0, zone Normal: 16 pages in unavailable ranges",
  "[    0.000000] pcpu-alloc: s0 r0 d32768 u32768 alloc=1*32768",
  "[    0.000000] pcpu-alloc: [0] 0 ",
  "[    0.000000] Kernel command line: console=hvc0 rdinit=/init",
  "[    0.000000] printk: log buffer data + meta data: 131072 + 458752 = 589824 bytes",
  "[    0.000000] Dentry cache hash table entries: 262144 (order: 9, 2097152 bytes, linear)",
  "[    0.000000] Inode-cache hash table entries: 131072 (order: 8, 1048576 bytes, linear)",
  "[    0.000000] Built 1 zonelists, mobility grouping on.  Total pages: 524272",
  "[    0.000000] mem auto-init: stack:all(zero), heap alloc:off, heap free:off",
  "[    0.000000] SLUB: HWalign=64, Order=0-3, MinObjects=0, CPUs=1, Nodes=1",
  "[    0.000000] NR_IRQS: 32",
  "[    0.000000] clocksource: jiffies: mask: 0xffffffff max_cycles: 0xffffffff, max_idle_ns: 19112604462750000 ns",
  "[    0.000006] sched_clock: 64 bits at 1000MHz, resolution 1ns, wraps every 4398046511103ns",
  "[    0.000010] clocksource: wasm_clock: mask: 0xffffffffffffffff max_cycles: 0x1cd42e4dffb, max_idle_ns: 881590591483 ns",
  "[    0.000458] printk: legacy console [hvc0] enabled",
  "[    0.000907] pid_max: default: 32768 minimum: 301",
  "[    0.001291] Mount-cache hash table entries: 4096 (order: 3, 32768 bytes, linear)",
  "[    0.001311] Mountpoint-cache hash table entries: 4096 (order: 3, 32768 bytes, linear)",
  "[    0.002419] VFS: Finished mounting rootfs on nullfs",
  "[    0.009634] kwemu: features fp asimd aes pmull sha1 sha2 crc32 atomics cpuid sha3 sha512 (kwemu implements 0xff, enabled 0xff)",
  "[    0.010192] Memory: 2052048K/2097088K available (0K kernel code, 671K rwdata, 836K rodata, 24K init, 9529K bss, 44416K reserved, 0K cma-reserved)",
  "[    0.011890] devtmpfs: initialized",
  "[    0.012676] posixtimers hash table entries: 512 (order: 0, 4096 bytes, linear)",
  "[    0.012714] futex hash table entries: 256 (6144 bytes on 1 NUMA nodes, total 6 KiB, linear).",
  "[    0.013010] NET: Registered PF_NETLINK/PF_ROUTE protocol family",
  "[    0.014111] usbcore: registered new interface driver usbfs"
];
/** The lines the film stops on. */
export const AT = {linux: 0, wasm: 21, cpu: 27};
/** The command api/play.js spawns in the guest. */
export const EXEC = 'exec /tmp/doom -iwad /mnt/game/game.wad -warp 1 1 -nosound';
/** Doom's start-up, as it printed it (the licence paragraph and three path notices are left out). */
export const BANNER: readonly string[] = [
  "                           Doom Generic 0.1",
  "Z_Init: Init zone memory allocation daemon. ",
  "V_Init: allocate screens.",
  "M_LoadDefaults: Load system defaults.",
  "W_Init: Init WADfiles.",
  " adding /mnt/game/game.wad",
  "===========================================================================",
  "                            DOOM Shareware",
  "===========================================================================",
  "I_Init: Setting up machine state.",
  "M_Init: Init miscellaneous info.",
  "R_Init: Init DOOM refresh daemon - ...................",
  "P_Init: Init Playloop state.",
  "S_Init: Setting up sound."
];
