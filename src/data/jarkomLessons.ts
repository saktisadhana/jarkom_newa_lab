import type { LessonSection } from '../types/jarkom';

export const JARKOM_LESSONS: LessonSection[] = [
  {
    id: 'ch4-data-plane',
    chapter: 'ch4',
    title: 'Chapter 4 · Network Layer: Data Plane',
    subtitle: 'Router Hardware, Queuing, IPv4 Header & Fragmentation, CIDR/VLSM, NAT, IPv6, OpenFlow',
    cards: [
      {
        id: 'ch4-router-arch',
        title: 'Forwarding vs Routing, Switching Fabrics & Queuing',
        tag: 'Ch 4.1–4.2',
        summary:
          'Data-plane forwarding happens locally in hardware nanoseconds using a shadow copy of the forwarding table stored on each input line card (TCAM enables O(1) parallel Longest Prefix Matching). Control-plane routing computes paths across the network in software.',
        formula:
          'RFC 3439 Buffer Sizing:   B = (RTT * C) / sqrt(N)\nWFQ Bandwidth Share:     Share_i = R * (w_i / sum(w_j))\nOutput Queuing Speedup:  Fabric >= N * R_line eliminates input HOL blocking',
        table: {
          headers: ['Fabric Type', 'Mechanism', 'Key Bottleneck'],
          rows: [
            ['Via Memory', 'CPU copies packet in/out of system RAM', 'Two memory-bus crossings (bandwidth B/2)'],
            ['Via Shared Bus', 'Input transfers directly to output over 1 bus', 'Single packet crosses bus at a time'],
            ['Crossbar / Clos', '2N switched paths connect ports in grid', 'Parallel disjoint flows; HOL at 1× speedup'],
          ],
        },
        pitfalls: [
          'Input Head-of-Line (HOL) blocking occurs when a queued front packet waiting for a busy output stalls trailing packets destined for completely idle outputs.',
          'Strict Priority scheduling can completely starve low-priority queues during heavy priority bursts; WFQ prevents starvation via guaranteed minimum weight shares.',
        ],
      },
      {
        id: 'ch4-ipv4-frag',
        title: 'IPv4 Header Anatomy, Checksum & Fragmentation',
        tag: 'Ch 4.3',
        summary:
          'Standard IPv4 headers are 20 bytes (IHL = 5 four-byte words). Routers fragment packets exceeding outgoing link MTU; reassembly happens exclusively at the final destination host.',
        formula:
          'Max Payload / Fragment = floor((MTU - HeaderBytes) / 8) * 8\nFragment Offset (8B)   = Cumulative Preceding Payload Bytes / 8\nMF Flag                = 1 (more fragments follow), 0 (final fragment)',
        table: {
          headers: ['IPv4 Header Field', 'Width', 'Exam Role'],
          rows: [
            ['Header Length (IHL)', '4 bits', 'Counts 4-byte words so receivers locate payload past variable options'],
            ['Identification', '16 bits', 'Groups all fragments belonging to the same original datagram'],
            ['Flags (MF) & Offset', '3 + 13 bits', 'Marks last fragment (MF=0) and payload byte offset in 8-byte units'],
            ['Time-To-Live (TTL)', '8 bits', 'Decremented every hop -> forces IPv4 Header Checksum recomputation'],
            ['Header Checksum', '16 bits', 'Removed in IPv6 along with router fragmentation (40B fixed header)'],
          ],
        },
        pitfalls: [
          'When an already fragmented packet passes through a smaller MTU link, new sub-fragment offsets advance from the incoming fragment’s offset—NOT from 0.',
          'Overlapping fragment offsets can crash unpatched host OS reassemblers (the classic Teardrop DoS vulnerability).',
        ],
      },
      {
        id: 'ch4-cidr-nat',
        title: 'CIDR, Contiguous VLSM, LPM, DHCP, NAT & OpenFlow',
        tag: 'Ch 4.3–4.4',
        summary:
          'CIDR drops rigid classful boundaries using a.b.c.d/x prefixes. Routers match incoming destination IPs against all prefixes and select the most specific (longest) match.',
        formula:
          'Usable Hosts (/p <= 30) = 2^(32 - p) - 2   (subtract Network ID & Broadcast)\nBlock Size in 4th Octet  = 256 - Mask_4th_Octet   (/25=128, /26=64, /27=32, /28=16)',
        pitfalls: [
          'Contiguous VLSM: after allocating 200.10.0.0/24 (.0.0–.0.255), the very next free /26 block is 200.10.1.0/26 (.1.0–.1.63), NOT .1.64/26.',
          'DHCP DISCOVER uses L2 broadcast FF-FF-FF-FF-FF-FF because the booting client knows neither the DHCP server IP nor MAC.',
          'In OpenFlow match+action tables, overlapping wildcard rules resolve deterministically by highest numeric Priority, updating only the winning rule’s counters.',
        ],
      },
    ],
  },
  {
    id: 'ch5-control-plane',
    chapter: 'ch5',
    title: 'Chapter 5 · Network Layer: Control Plane',
    subtitle: 'Dijkstra Link-State, Bellman-Ford Distance-Vector, RIP vs Hierarchical OSPF, BGP, SDN & Management',
    cards: [
      {
        id: 'ch5-ls-dv',
        title: 'Link-State (Dijkstra) vs Distance-Vector (Bellman-Ford)',
        tag: 'Ch 5.2',
        summary:
          'LS floods full link-state topology globally so every router runs Dijkstra independently (O(n^2)). DV runs Bellman-Ford asynchronously by exchanging distance vectors only with direct neighbors.',
        formula:
          'Bellman-Ford:  Dx(y) = min_v { c(x,v) + Dv(y) }\nDijkstra Relax: D(w) = min( D(w), D(x) + c(x,w) )',
        table: {
          headers: ['Property', 'Link-State (OSPF)', 'Distance-Vector (RIP)'],
          rows: [
            ['Knowledge Scope', 'Global map via LSA flooding', 'Local neighbor vectors only'],
            ['Link Cost Decrease', 'Converges after flooding + Dijkstra', 'Good news travels 1 hop per round'],
            ['Link Cost Increase', 'Flooded LSAs prevent loops fast', 'Bad news slow -> Count-to-Infinity'],
            ['Loop Mitigation', 'Consistent identical area graph', 'Poisoned Reverse (fixes 2-node only)'],
          ],
        },
        pitfalls: [
          'Poisoned Reverse hides routes from direct next-hop neighbors only; it FAILS on routing cycles of 3 or more nodes.',
          'DV goes quiescent once stabilized and only emits triggered updates when a node’s own minimum-cost vector changes.',
          'Traffic-dependent link weights in Link-State routing can induce synchronous route oscillations between paths.',
        ],
      },
      {
        id: 'ch5-ospf-bgp',
        title: 'Intra-AS (RIP / Hierarchical OSPF) & Inter-AS (BGP Policy)',
        tag: 'Ch 5.3–5.4',
        summary:
          'RIP uses hop count (max 15; 16 = infinity). Hierarchical OSPF partitions an AS into local areas linked via Backbone Area 0 through Area Border Routers (ABRs). BGP governs inter-AS reachability via policy attributes.',
        formula:
          'BGP Decision Cascade (in strict order):\n1. Highest Local Preference (commercial/peering policy)\n2. Shortest AS-PATH length\n3. Closest NEXT-HOP via intra-AS IGP cost (Hot-Potato routing)\n4. Lowest BGP Router ID',
        pitfalls: [
          'Inter-area OSPF traffic ALWAYS traverses Source Area -> Source ABR -> Backbone Area 0 -> Dest ABR -> Dest Area, choosing the lowest total end-to-end summary cost.',
          'BGP evaluates Local Preference BEFORE shortest AS-PATH: free peering with a 4-AS path beats paid transit with a 2-AS path when Local Pref is higher.',
          'iBGP split-horizon prevents relaying iBGP routes to other iBGP peers, requiring full iBGP mesh or Route Reflectors.',
        ],
      },
      {
        id: 'ch5-sdn-icmp',
        title: 'SDN OpenFlow Southbound, ICMP & NETCONF/YANG',
        tag: 'Ch 5.5–5.7',
        summary:
          'SDN separates control (remote controller) from data plane (switches). ICMP carries network diagnostics; NETCONF replaces ad-hoc SNMP SETs with transactional configuration.',
        table: {
          headers: ['Protocol / Mechanism', 'Key Direction / Codes / Operations'],
          rows: [
            ['OpenFlow Southbound', 'Switch->Controller: packet-in, port-status | Controller->Switch: modify-state'],
            ['ICMP Ping', 'Echo Request = Type 8 Code 0 | Echo Reply = Type 0 Code 0'],
            ['ICMP Traceroute', 'Intermediate routers = Type 11 Code 0 (TTL=0) | Final host = Type 3 Code 3'],
            ['NETCONF / YANG', 'Transactional XML RPC over SSH: <lock> -> <edit-config> -> commit -> <unlock>'],
          ],
        },
        pitfalls: [
          'A `* * *` timeout at intermediate hop k followed by normal responses at hops k+1..n means Router k forwards packets fine but rate-limits/blocks ICMP Type 11.',
          'Pure reactive per-flow `packet-in` processing risks saturating the SDN controller channel under port-scan floods.',
        ],
      },
    ],
  },
  {
    id: 'ch6-link-layer',
    chapter: 'ch6',
    title: 'Chapter 6 · Link Layer & Local Area Networks',
    subtitle: 'NIC Hardware, Parity & CRC XOR, ALOHA, CSMA/CD, MAC & ARP, Switches, VLANs, MPLS, Day in the Life',
    cards: [
      {
        id: 'ch6-crc-parity',
        title: 'Error Detection: 1D/2D Parity, Checksums & CRC Mod-2 XOR',
        tag: 'Ch 6.1–6.2',
        summary:
          'Link-layer nodes include hosts, routers, switches, and APs, with framing/MAC/CRC implemented primarily in NIC hardware. Wireless links add local ACKs to prevent expensive end-to-end recovery.',
        formula:
          'Sender CRC:    Divide (D || 0^r) by G (width r+1) using mod-2 XOR -> Remainder R\nReceiver CRC:  Divide received <D,R> by G (NO extra zeros) -> Remainder != 0 => Error!',
        pitfalls: [
          'Single parity misses ALL even-count bit flips (2, 4, 6...); 2D even parity locates row+col intersection to correct any 1-bit error.',
          'An r-bit CRC guarantees 100% detection of every burst error spanning fewer than r + 1 contiguous bits.',
          'When Ethernet NICs detect a CRC failure, the corrupted frame is silently discarded—preventing garbage data propagation and MAC-table poisoning.',
        ],
      },
      {
        id: 'ch6-mac-aloha',
        title: 'Multiple Access: Slotted/Pure ALOHA & Ethernet CSMA/CD',
        tag: 'Ch 6.3',
        summary:
          'Random access MAC protocols manage contention on shared media. CSMA/CD senses carrier, aborts on collision, sends a jam signal, and waits binary exponential backoff.',
        formula:
          'Slotted ALOHA:  S = N * p * (1 - p)^(N - 1)      (max 1/e ≈ 0.368)\nPure ALOHA:     S = N * p * (1 - p)^(2*(N - 1))  (max 1/(2e) ≈ 0.184, 2T window)\nCSMA/CD Eff:    Eff = 1 / (1 + 5 * (t_prop / t_trans))\nMin Frame Size: L_min >= (2 * d / v) * R         (backoff K in {0..2^m-1} * 512 bit-times)',
        pitfalls: [
          'Pure ALOHA has double the vulnerable period (2T) of Slotted ALOHA (1T), yielding exponent 2(N-1) and half the max efficiency.',
          'Halving collision distance or lowering bit rate helps small frames finish after round-trip propagation time 2*d/v.',
        ],
      },
      {
        id: 'ch6-switch-vlan',
        title: 'MAC, ARP, Ethernet Switches, VLAN 802.1Q, MPLS & Day in the Life',
        tag: 'Ch 6.4–6.7',
        summary:
          'MAC addresses are flat 48-bit IDs replaced at every router hop (while L3 IP stays end-to-end). Switches self-learn from Source MACs and age out stale entries.',
        table: {
          headers: ['Switch / LAN Condition', 'Exact Behavior'],
          rows: [
            ['Dest MAC known on diff port', 'Forward exclusively out that single destination port'],
            ['Dest MAC known on SAME port', 'Filter and drop frame (same segment already received it)'],
            ['Dest MAC unknown or broadcast', 'Flood out every interface except the incoming port'],
            ['No MAC for next-hop IP in cache', 'Host broadcasts ARP Request on local LAN (routers stop ARP)'],
            ['802.1Q Trunk Frame', 'Inserts 4-byte tag (TPID 0x8100 + 12-bit VID) & recomputes CRC'],
          ],
        },
        pitfalls: [
          'Switches learn Source MACs even from broadcast frames (like ARP or DHCP Discover), enabling immediate unicast return forwarding.',
          'Before an off-subnet DNS query can leave a freshly booted laptop LAN interface, ARP MUST resolve the local default gateway router’s MAC address.',
          'Transparent Layer-2 switches never increment hop count or create ARP boundaries; only Layer-3 router interfaces terminate ARP domains.',
        ],
      },
    ],
  },
];
