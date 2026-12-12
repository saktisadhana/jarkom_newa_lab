import type { JarkomQuestion } from '../types/jarkom';

export const QUESTIONS_HARD: JarkomQuestion[] = [
  // ================= CHAPTER 4 (Hard: 5 MCQ + 3 Fill) =================
  {
    id: 'H01',
    chapter: 'ch4',
    subtopic: 'Output Port Speedup & Queuing',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 18–21',
    question:
      'Consider an N×N router where packets of equal size arrive simultaneously at all N input ports, each operating at line rate R_line. Under what fabric speedup condition can output queuing guarantee zero input-side Head-of-Line blocking even in the worst-case multicast/converging scenario?',
    options: [
      'When switching fabric speed equals 1× R_line per input port and buffers tail-drop aggressively',
      'When switching fabric runs at N× R_line so N converging packets drain within one slot time',
      'When input line cards use Priority Queuing over shadow tables without changing clock rates',
      'When RFC 3439 router output buffers scale inversely with active links instead of flow count',
    ],
    correctIndex: 1,
    explanation:
      'If all N input ports send packets destined for the exact same output port simultaneously, zero input queuing requires the fabric to drain all N packets within a single packet transmission slot—demanding a fabric speedup of N times R_line.',
    keyTakeaway: 'Eliminating worst-case input contention requires an N× switching fabric speedup relative to R_line.',
  },
  {
    id: 'H02',
    chapter: 'ch4',
    subtopic: 'Overlapping Fragments & Teardrop Attack',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 33 / EAS Bank',
    question:
      'Why does performing IPv4 datagram reassembly exclusively at the final destination host eliminate router overhead yet remain vulnerable to malformed Teardrop attacks if the host OS stack fails to validate fragment boundaries?',
    options: [
      'Routers avoid storing fragment state, whereas overlapping fragment offsets can trigger negative allocation bugs during host reassembly',
      'Routers recompute partial transport checksums on every fragment, whereas overlapping offsets disable destination NIC CRC filtering',
      'Intermediate switches buffer incomplete fragments across 802.1Q trunks until the destination issues an ICMP Type 11 reassembly probe',
      'Overlapping MF flags alter the source IPv4 header checksum dynamically so edge firewalls treat forged fragments as authenticated sessions',
    ],
    correctIndex: 0,
    explanation:
      'Keeping reassembly solely at endpoints keeps router cores stateless and fast. However, in the classic Teardrop attack, crafted fragments specify overlapping Fragment Offsets and lengths, triggering buffer underflow/memory faults in unpatched destination OS reassemblers.',
    keyTakeaway: 'Destination-only reassembly keeps routers stateless, while overlapping fragment offsets exploit OS reassembly bugs (Teardrop).',
  },
  {
    id: 'H03',
    chapter: 'ch4',
    subtopic: 'CIDR Aggregation & Specific Route Exception',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 37–38',
    question:
      'ISP-West announces aggregate prefix 200.23.16.0/20 to the Internet. Organization Z originally belonged inside that block (200.23.20.0/23) but later switches providers to ISP-East, which begins advertising 200.23.20.0/23 alongside ISP-West’s existing /20 summary. How do global core routers handle packets addressed to 200.23.21.45?',
    options: [
      'Routers drop packets unless ISP-West withdraws and splits 200.23.16.0/20 into disjoint /24 prefixes',
      'Routers prefer ISP-West automatically because /20 covers a broader numerical subnet range than /23',
      'Routers forward strictly to ISP-East because /23 outranks /20 under Longest Prefix Matching',
      'Routers split packets evenly between ISP-West and ISP-East using ECMP across matching CIDR prefixes',
    ],
    correctIndex: 2,
    explanation:
      '200.23.21.45 matches both 200.23.16.0/20 and 200.23.20.0/23. Under Longest Prefix Matching, the more specific /23 prefix (23 matching leading bits vs 20) wins cleanly without requiring ISP-West to de-aggregate its /20 advertisement.',
    keyTakeaway: 'Longest Prefix Matching allows multi-homed or migrated subnets (/23) to override broader ISP aggregates (/20).',
  },
  {
    id: 'H04',
    chapter: 'ch4',
    subtopic: 'OpenFlow Flow-Table Match & Priority',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.4 · Slide 54–58',
    question:
      'An OpenFlow 1.0 switch table contains Rule 1 (Priority 500: src=10.1.*.*, dst=10.2.0.5 -> Drop) and Rule 2 (Priority 100: dst=10.2.*.* -> Forward Port 3). When a packet with src=10.1.0.9 and dst=10.2.0.5 arrives, what occurs?',
    options: [
      'The switch executes both actions sequentially by duplicating the frame while incrementing counters',
      'The switch selects Rule 2 because wildcard matching prefers fewer source constraints by prefix length',
      'The switch forwards packet-in headers to the SDN controller to resolve ambiguous wildcard matches',
      'The switch matches Rule 1 solely by highest numeric priority, drops the packet, and updates counters',
    ],
    correctIndex: 3,
    explanation:
      'When multiple OpenFlow entries overlap, priority ordering resolves ambiguity deterministically: the highest-priority matching rule (500 > 100) wins exclusively—Rule 1 drops the packet and increments its matched packet/byte counters.',
    keyTakeaway: 'Overlapping OpenFlow match-action rules resolve strictly by highest priority, applying its action and updating counters.',
  },
  {
    id: 'H05',
    chapter: 'ch4',
    subtopic: 'Service Models: Best-Effort vs Guaranteed Jitter',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.1 · Slide 6–7 / EAS Bank',
    question:
      'Which end-to-end guarantee is explicitly NOT provided by the Internet’s connectionless IP best-effort network service model?',
    options: [
      'Eventual statistical packet delivery across multi-hop autonomous systems during normal operation',
      'Strict upper bounds on inter-packet arrival delay variation (maximum jitter)',
      'Destination-based datagram forwarding across heterogeneous physical Ethernet and optical links',
      'Optional host-side fragmentation and reassembly identified by 16-bit IPv4 Identification values',
    ],
    correctIndex: 1,
    explanation:
      'IP’s best-effort architecture provides no guarantees on delivery, ordering, minimum bandwidth, or bounded delay/jitter—unlike ATM CBR/VBR or specialized IntServ service guarantees.',
    keyTakeaway: 'IP best-effort makes no guarantees on bandwidth, loss, ordering, or maximum packet jitter.',
  },

  // ================= CHAPTER 5 (Hard: 6 MCQ + 3 Fill) =================
  {
    id: 'H06',
    chapter: 'ch5',
    subtopic: 'DV Propagation Delay & Triggered Updates',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 34–36 / EAS Bank',
    question:
      'In an asynchronous Distance-Vector network starting from steady state, when does a router send a triggered update to neighbors, and how quickly does "good news" (a link cost reduction) propagate across a chain of k hops?',
    options: [
      'Updates flood immediately via LSA broadcast across the AS, converging in zero rounds',
      'Updates fire only when a node’s own least-cost vector changes, propagating one hop per round',
      'Updates fire solely on 30-second periodic timers so good news travels slower than bad news',
      'Updates transmit only after a controller acknowledges every neighbor’s distance matrix',
    ],
    correctIndex: 1,
    explanation:
      'A DV node sends updated vectors to neighbors only if its least-cost vector actually changes; otherwise the algorithm goes quiescent. Cost decreases ("good news") propagate deterministically one router hop per message round.',
    keyTakeaway: 'DV sends updates only when its own distance vector changes; improvements advance one hop per iteration.',
  },
  {
    id: 'H07',
    chapter: 'ch5',
    subtopic: 'OSPF vs RIP Convergence & Topology',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.3 · Slide 41–46 / EAS Bank',
    question:
      'What structural property explains why all routers within a single OSPF area maintain identical forwarding databases shortly after a link failure, whereas RIP routers may transiently point traffic into loops?',
    options: [
      'OSPF routers flood authenticated LSAs so each computes Dijkstra independently on the identical complete area map',
      'OSPF limits every path to 15 hops maximum whereas RIP permits unbounded hop counts that delay Bellman-Ford convergence',
      'OSPF encodes full AS-PATH lists in every LSA whereas RIP exchanges routing vectors over unreliable UDP broadcasts',
      'OSPF disables periodic table refreshes completely while RIP waits for 180-second route expiration hold-downs',
    ],
    correctIndex: 0,
    explanation:
      'In OSPF, reliable flooding gives every router in an area the exact same Link-State Database (full topology graph), so independent Dijkstra runs agree consistently. RIP exchanges summary vectors locally, permitting transient stale loops.',
    keyTakeaway: 'OSPF floods complete link maps per area so routers run Dijkstra on identical graphs; RIP relies on local vectors.',
  },
  {
    id: 'H08',
    chapter: 'ch5',
    subtopic: 'BGP Valley-Free Export Policy',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 59–61',
    question:
      'Stub enterprise network X is dual-homed to two competing ISP providers B and C. Which BGP route export policy ensures X never accidentally acts as a transit network carrying traffic from B to C?',
    options: [
      'X advertises routes learned from B solely to C while blocking customer prefix announcements toward B',
      'X raises Local Preference on C-learned routes above B-learned routes inside internal iBGP speakers',
      'X advertises only its own prefixes to B and C, never re-advertising B-learned routes to C or vice versa',
      'X strips its own ASN from AS-PATH before sending eBGP updates across ISP peering points',
    ],
    correctIndex: 2,
    explanation:
      'If X never advertises B’s routes to C (and never advertises C’s routes to B), neither ISP learns a path through X to reach the other, enforcing valley-free non-transit customer behavior.',
    keyTakeaway: 'Dual-homed stub networks avoid carrying transit traffic by exporting ONLY their own prefixes to providers.',
  },
  {
    id: 'H09',
    chapter: 'ch5',
    subtopic: 'Hot-Potato Routing Mechanics',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 56–58',
    question:
      'Suppose router 1d inside AS1 receives identical-AS-PATH eBGP advertisements for prefix X from two border routers 1b (intra-AS OSPF cost 8 from 1d) and 1c (intra-AS OSPF cost 3 from 1d), even though 1b’s external peer has fewer hops inside downstream AS2. Under Hot-Potato routing, which egress router does 1d choose?',
    options: [
      'Egress 1b because BGP minimizes downstream inter-AS router hops inside neighboring AS2',
      'Both 1b and 1c equally via per-packet round-robin load balancing across iBGP links',
      'Neither until remote AS2 advertises matching Multi-Exit Discriminator (MED) values',
      'Egress 1c because Hot-Potato routing selects the gateway with lowest intra-AS IGP cost',
    ],
    correctIndex: 3,
    explanation:
      'Hot-Potato routing instructs a router to choose the BGP NEXT-HOP with the smallest intra-AS cost (typically measured via OSPF/IS-IS)—getting packets out of the local AS as cheaply as possible regardless of downstream hops in other ASes.',
    keyTakeaway: 'Hot-Potato routing picks the NEXT-HOP with lowest local intra-AS (IGP) cost to exit the domain quickly.',
  },
  {
    id: 'H10',
    chapter: 'ch5',
    subtopic: 'SDN Southbound & Control Loops',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.5 · Slide 66–71 / EAS Bank',
    question:
      'In an SDN control plane using OpenFlow, which message pair represents a switch reporting an unexpected packet or link failure up to the controller, followed by the controller reprogramming the switch?',
    options: [
      'Northbound REST query (switch-to-controller) -> SNMP lock (controller-to-switch)',
      'echo-request (controller-to-switch) -> LSA-flood (switch-to-controller)',
      'packet-in / port-status (switch-to-controller) -> modify-state (controller-to-switch)',
      'modify-state (switch-to-controller) -> ARP-reply (controller-to-switch)',
    ],
    correctIndex: 2,
    explanation:
      'OpenFlow Southbound communication carries asynchronous events like packet-in (table miss) and port-status (link up/down) from switch to controller, while the controller responds with modify-state messages to add/update/delete flow rules.',
    keyTakeaway: 'OpenFlow: switch -> controller uses packet-in / port-status; controller -> switch uses modify-state.',
  },
  {
    id: 'H11',
    chapter: 'ch5',
    subtopic: 'iBGP Split-Horizon & Full Mesh Requirement',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 51–53',
    question:
      'Why does standard iBGP require either a logical full-mesh topology among all BGP speakers inside an AS or dedicated Route Reflectors?',
    options: [
      'iBGP runs directly over raw Ethernet broadcast frames that cannot cross Area Border Routers inside OSPF',
      'AS-PATH strips local AS numbers during internal updates, disabling Bellman-Ford convergence inside Area 0',
      'A router never relays iBGP-learned routes to other iBGP peers, requiring full mesh or Reflectors',
      'IP fragmentation limits internal routing packets whenever iBGP sessions traverse more than two OSPF links',
    ],
    correctIndex: 2,
    explanation:
      'Unlike eBGP (which uses AS-PATH for loop prevention), AS-PATH does not change inside the same AS. Therefore, iBGP enforces a split-horizon rule: a router never relays a route learned over iBGP to another iBGP peer—necessitating full mesh or Route Reflectors.',
    keyTakeaway: 'iBGP speakers do not re-advertise iBGP-learned routes to other iBGP peers, requiring full mesh or Route Reflectors.',
  },

  // ================= CHAPTER 6 (Hard: 5 MCQ + 3 Fill) =================
  {
    id: 'H12',
    chapter: 'ch6',
    subtopic: 'CRC Receiver Verification & Error Dropping',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–20 / EAS Bank',
    question:
      'An Ethernet NIC receives a frame <D,R> and performs modulo-2 division of the full received bitstring <D,R> by the shared generator G (without appending r zeros). What does a non-zero remainder indicate, and what action does Ethernet take?',
    options: [
      'It locates the flipped bit position so the NIC repairs the frame silently before IPv4 delivery',
      'It triggers the Ethernet switch to broadcast an ICMP Type 3 CRC NACK back toward the sender MAC',
      'It indicates valid alignment because receiver verification appends r extra zeros only on odd frames',
      'It reveals transmission corruption occurred, so the Ethernet NIC silently drops the damaged frame',
    ],
    correctIndex: 3,
    explanation:
      'Because the sender constructed <D,R> as an exact mod-2 multiple of G, dividing <D,R> by G cleanly yields zero iff no detectable error occurred. Any non-zero remainder reveals bit corruption, and Ethernet drops corrupted frames silently.',
    keyTakeaway: 'Receiver divides <D,R> by G (no zero padding): non-zero remainder means corruption -> Ethernet NIC silently drops frame.',
  },
  {
    id: 'H13',
    chapter: 'ch6',
    subtopic: 'MAC Rewrite vs Persistent IP Across Routers',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 45–47 / EAS Bank',
    question:
      'Host A (IP 111.111.111.111, MAC 74-29-9C-E8-FF-55) sends an IP datagram to Host B (IP 222.222.222.222, MAC 49-BD-D2-C7-56-2A) across intermediate Router R. Immediately after Router R forwards the datagram onto Host B’s LAN, which addresses occupy the Ethernet frame and IP datagram headers?',
    options: [
      'Src MAC = Host A MAC, Dst MAC = Host B MAC; Src IP = Router R WAN IP, Dst IP = Host B IP',
      'Src MAC = Router R ingress MAC, Dst MAC = FF-FF-FF-FF-FF-FF; Src IP = Host A IP, Dst IP = Router R IP',
      'Src MAC = Router R egress MAC, Dst MAC = Host B MAC; Src IP = Host A IP, Dst IP = Host B IP',
      'Src MAC = Host A MAC, Dst MAC = Router R ingress MAC; Src IP = Host A IP, Dst IP = Host B IP',
    ],
    correctIndex: 2,
    explanation:
      'Router R strips the incoming link frame and creates a brand-new link frame with R’s outgoing interface MAC as Source MAC and Host B’s MAC as Destination MAC, while preserving the end-to-end IP addresses (without NAT).',
    keyTakeaway: 'At each router hop, Link-Layer Src/Dst MAC addresses are rewritten; L3 Src/Dst IPs stay end-to-end.',
  },
  {
    id: 'H14',
    chapter: 'ch6',
    subtopic: 'Switch Aging, Flooding & Broadcast Sniffing',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 41, 51–53 / EAS Bank',
    question:
      'Why does an Ethernet switch maintain an aging-out timer (TTL) for every MAC-to-port mapping in its switch table rather than keeping learned entries forever?',
    options: [
      'So stale entries expire when hosts unplug, move ports, or get replaced, ensuring frames do not misdeliver',
      'So switches flush MAC bindings every 15 seconds to force periodic ARP flooding for link-layer latency calibration',
      'Because IEEE 802.3 forbids holding more than 64 MAC entries concurrently inside hardware switch ASICs',
      'To purge broadcast MAC FF-FF-FF-FF-FF-FF entries that switches record whenever DHCP clients join',
    ],
    correctIndex: 0,
    explanation:
      'If a host disconnects or relocates to a different switch port without sending traffic, stale switch-table entries would blackhole incoming frames toward the old port. Aging out invalidates idle entries after a timeout.',
    keyTakeaway: 'Switch table aging-out expires stale MAC-port mappings when hosts relocate or disconnect.',
  },
  {
    id: 'H15',
    chapter: 'ch6',
    subtopic: 'IEEE 802.1Q Trunk Header & CRC Recomputation',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 60–61',
    question:
      'When an access switch forwards an untagged Ethernet frame onto an 802.1Q VLAN trunk port connecting to another switch, what exact modifications occur to the frame?',
    options: [
      'A 4-byte 802.1Q tag (TPID 0x8100 + 12-bit VLAN ID) is inserted and the 4-byte Ethernet CRC is recomputed',
      'The destination 48-bit MAC address is overwritten with the 12-bit VLAN ID padded by 36 zero bits',
      'An IPv4 header option field carries the VLAN ID while the Layer-2 CRC remains untouched for hardware speed',
      'The preamble shrinks from 8 bytes to 4 bytes so total frame length stays strictly identical across trunk links',
    ],
    correctIndex: 0,
    explanation:
      '802.1Q inserts a 4-byte tag containing the 2-byte Tag Protocol Identifier (0x8100) and 2-byte TCI (priority + DEI + 12-bit VLAN ID) directly after Source MAC, which changes frame contents and forces CRC recomputation.',
    keyTakeaway: '802.1Q inserts a 4-byte tag (0x8100 + 12-bit VID) into Ethernet frames and recomputes CRC.',
  },
  {
    id: 'H16',
    chapter: 'ch6',
    subtopic: 'MPLS Label Switching Mechanics',
    difficulty: 'hard',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.5 · Slide 63–66',
    question:
      'How does an MPLS-capable Label Switching Router (LSR) determine the outgoing interface for an arriving MPLS-encapsulated frame inside a carrier core?',
    options: [
      'It runs Longest Prefix Matching over the inner IPv4 destination address while keeping the MPLS label immutable',
      'It matches the fixed-length incoming MPLS label directly to look up outgoing port and swap in the new label',
      'It strips all MPLS labels on every intermediate core router and queries an external BGP route server',
      'It inspects TCP destination port numbers inside the encapsulated payload to select QoS trunk queues',
    ],
    correctIndex: 1,
    explanation:
      'MPLS enables fixed-length label forwarding at Layer 2.5 without inspecting IP headers in the core: each LSR maps (in-label) -> (out-label, out-interface), swaps the label, and forwards directly.',
    keyTakeaway: 'MPLS LSRs switch on fixed-length labels (swap in-label -> out-label, out-interface) without IP header lookup.',
  },

  // ================= HARD FILL-INS (9 Calculation Questions) =================
  {
    id: 'H17',
    chapter: 'ch4',
    subtopic: 'VLSM Sequential Block Allocation',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank #16 Corrected',
    question:
      'An organization owns address block 200.10.0.0/22. Department A (200 hosts) is allocated the first subnet 200.10.0.0/24. Department B needs 40 usable host addresses (requiring a /26). Applying contiguous VLSM allocation without leaving gaps, what is the network CIDR (a.b.c.d/p) assigned to Department B?',
    answerSpec: {
      kind: 'ip',
      expected: '200.10.1.0/26',
      placeholder: 'e.g. 200.10.x.y/26',
    },
    workedSteps: [
      '200.10.0.0/22 spans 200.10.0.0 through 200.10.3.255.',
      'Department A uses 200.10.0.0 – 200.10.0.255 (200.10.0.0/24).',
      'Department B needs 40 hosts -> smallest power of 2 satisfying 2^h - 2 >= 40 is 2^6 = 64 (/26).',
      'The very next unused address aligned on a /26 boundary is 200.10.1.0 -> 200.10.1.0/26 (ending at .1.63).',
    ],
    explanation:
      'Immediately after 200.10.0.0/24 ends at 200.10.0.255, the next unused block begins at 200.10.1.0. Because .0 is naturally divisible by 64, 200.10.1.0/26 is the exact contiguous VLSM block for Department B.',
    keyTakeaway: 'Contiguous VLSM always allocates the next naturally aligned free block (e.g. 200.10.1.0/26 immediately after .0.0/24).',
  },
  {
    id: 'H18',
    chapter: 'ch4',
    subtopic: 'Longest Prefix Matching Binary Tie-Break',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.2 · Slide 13–14',
    contextBlock:
      'Forwarding Table:\n  200.23.16.0/20   -> Link 0\n  200.23.24.0/23   -> Link 1\n  200.23.24.128/25 -> Link 2\n  200.23.24.160/27 -> Link 3\n  0.0.0.0/0        -> Link 4',
    question:
      'A datagram arrives with destination IPv4 address 200.23.24.170. Which outgoing interface label (e.g., Link 2) is selected by Longest Prefix Matching?',
    answerSpec: {
      kind: 'text',
      expected: 'Link 3',
      accepted: ['3', 'Link3'],
      placeholder: 'e.g. Link 3',
    },
    workedSteps: [
      '4th octet 170 in binary = 10101010.',
      '/20 (200.23.16.0 – 200.23.31.255): matches (20 bits).',
      '/23 (200.23.24.0 – 200.23.25.255): matches (23 bits).',
      '/25 (200.23.24.128 – 200.23.24.255): 170 starts with 1... -> matches (25 bits).',
      '/27 (200.23.24.160 – 200.23.24.191): 160 = 10100000, 170 = 10101010 -> first 3 bits 101 match (27 bits).',
      'Longest match = 27 bits -> Link 3.',
    ],
    explanation:
      'All five entries match 200.23.24.170, including 200.23.24.160/27 (which covers .160 through .191). With 27 matching prefix bits, Link 3 wins Longest Prefix Matching.',
    keyTakeaway: 'Verify the subnet host range of every CIDR prefix and pick the matching rule with the largest /p.',
  },
  {
    id: 'H19',
    chapter: 'ch4',
    subtopic: 'Secondary Re-Fragmentation Offset',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'fragment',
    slideRef: 'Ch 4.3 · Slide 33',
    question:
      'An original 3,000-byte IPv4 datagram (20 B header) was split by Router R1 (MTU = 1,500 B) into three fragments, where Fragment 2 carries 1,480 B of payload starting at offset = 185 (with MF = 1). Fragment 2 subsequently passes through Router R2 whose outgoing link has MTU = 600 bytes (20 B IPv4 header). What Fragment Offset (in 8-byte units) is written into the SECOND sub-fragment created from Fragment 2?',
    answerSpec: {
      kind: 'number',
      expected: '257',
      numericValue: 257,
      tolerance: 0,
      unit: '8-byte units',
      placeholder: 'Enter integer offset',
    },
    workedSteps: [
      'Original Fragment 2 starts at byte 185 * 8 = 1,480 of the original datagram payload and holds 1,480 B.',
      'At R2 (MTU = 600 B, header = 20 B): max payload per sub-fragment = floor(580 / 8) * 8 = 576 B (72 offset units).',
      'Sub-fragment 2a carries bytes 1,480..2,055 (576 B), offset = 185, MF = 1.',
      'Sub-fragment 2b (the second sub-fragment) starts at byte 1,480 + 576 = 2,056 -> offset = 2,056 / 8 = 185 + 72 = 257.',
    ],
    explanation:
      'Secondary fragmentation adds the cumulative sub-fragment payload offset onto the incoming fragment’s original offset: 185 + (576 / 8) = 185 + 72 = 257.',
    keyTakeaway: 'When re-fragmenting a fragment, new offsets advance from the incoming fragment’s existing offset, not from 0.',
  },
  {
    id: 'H20',
    chapter: 'ch5',
    subtopic: 'Dijkstra Shortest Path Cost Calculation',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 22–28',
    contextBlock:
      'Undirected weighted graph (source u, target z):\n  c(u,v)=4, c(u,x)=2, c(v,x)=1, c(v,w)=3,\n  c(x,y)=5, c(w,y)=2, c(w,z)=6, c(y,z)=3',
    question:
      'Execute Dijkstra’s Link-State algorithm from source u on the graph above. What is the finalized shortest-path cost D(z)?',
    answerSpec: {
      kind: 'number',
      expected: '10',
      numericValue: 10,
      tolerance: 0,
      placeholder: 'Enter minimum cost D(z)',
    },
    workedSteps: [
      'Init N\'={u}: D(x)=2, D(v)=4, D(w)=∞, D(y)=∞, D(z)=∞.',
      'Step 1 pick x (2): N\'={u,x}; D(v)=min(4, 2+1)=3, D(y)=2+5=7.',
      'Step 2 pick v (3): N\'={u,x,v}; D(w)=3+3=6.',
      'Step 3 pick w (6): N\'={u,x,v,w}; D(y)=min(7, 6+2)=7, D(z)=6+6=12.',
      'Step 4 pick y (7): N\'={u,x,v,w,y}; D(z)=min(12, 7+3)=10. Path u->x->y->z costs 2+5+3 = 10.',
    ],
    explanation:
      'Although path u->x->v->w reaches w at cost 6, reaching y directly via u->x->y costs 7 (vs 8 via w), and extending y->z (+3) gives minimum total cost 10.',
    keyTakeaway: 'Always relax all unvisited neighbors at every Dijkstra step; an earlier direct shortcut (u->x->y) can beat longer hops.',
  },
  {
    id: 'H21',
    chapter: 'ch5',
    subtopic: 'Hierarchical OSPF ABR Path Cost',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.3 · Slide 45–46',
    contextBlock:
      'Hierarchical OSPF Metrics:\n  Area 1: c(R1a, ABR1)=3, c(R1a, ABR2)=6\n  Backbone Area 0: c(ABR1, ABR3)=8, c(ABR1, ABR4)=12, c(ABR2, ABR3)=4, c(ABR2, ABR4)=9\n  Area 2: c(ABR3, R2b)=5, c(ABR4, R2b)=2',
    question:
      'Using Hierarchical OSPF end-to-end inter-area path selection across Backbone Area 0, what is the minimum total OSPF cost from router R1a (Area 1) to router R2b (Area 2)?',
    answerSpec: {
      kind: 'number',
      expected: '15',
      numericValue: 15,
      tolerance: 0,
      placeholder: 'Enter minimum OSPF cost',
    },
    workedSteps: [
      'ABR1 -> R2b summary cost = min(8 + 5, 12 + 2) = min(13, 14) = 13.',
      'ABR2 -> R2b summary cost = min(4 + 5, 9 + 2) = min(9, 11) = 9.',
      'From R1a via ABR1: 3 + 13 = 16.',
      'From R1a via ABR2: 6 + 9 = 15 -> minimum path R1a -> ABR2 -> ABR3 -> R2b = 15.',
    ],
    explanation:
      'Even though ABR1 is closer to R1a inside Area 1 (cost 3 vs 6), Backbone Area 0 summary costs favor ABR2 -> ABR3 -> R2b (6 + 4 + 5 = 15), beating all paths via ABR1 (16 or 17).',
    keyTakeaway: 'Inter-area OSPF picks the ABR minimizing intra-area cost + Backbone/destination Area summary cost.',
  },
  {
    id: 'H22',
    chapter: 'ch5',
    subtopic: 'Distance-Vector Bad-News Loop Trace',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 36–37',
    contextBlock:
      '3-Node Topology: c(y,z)=1, c(x,z)=50. Initially c(x,y)=4 so Dy(x)=4 (direct) and Dz(x)=5 (via y).\nAt t=0, link c(x,y) jumps from 4 to 60. Poisoned Reverse is OFF.',
    question:
      'At Round 1, node y detects c(x,y)=60 and updates Dy(x) using z’s old vector Dz(x)=5, then sends its new Dy(x) to z. At Round 2, node z recomputes Dz(x). What value does Dz(x) hold after Round 2?',
    answerSpec: {
      kind: 'number',
      expected: '7',
      numericValue: 7,
      tolerance: 0,
      placeholder: 'Enter Dz(x) at Round 2',
    },
    workedSteps: [
      'Round 1 at y: Dy(x) = min(c(y,x), c(y,z) + Dz(x)) = min(60, 1 + 5) = 6.',
      'y advertises Dy(x) = 6 to z.',
      'Round 2 at z: Dz(x) = min(c(z,x), c(z,y) + Dy(x)) = min(50, 1 + 6) = 7.',
    ],
    explanation:
      'Because Poisoned Reverse is off, y believes z has a valid 5-cost path to x and adopts 1 + 5 = 6; z then blindly increments to 1 + 6 = 7, starting the count-to-infinity routing loop.',
    keyTakeaway: 'Without Poisoned Reverse, DV nodes bounce stale costs upward by 2*c(y,z) per cycle until hitting c(x,z).',
  },
  {
    id: 'H23',
    chapter: 'ch6',
    subtopic: 'CRC Receiver Error Syndrome',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–20',
    question:
      'A receiver gets frame <D,R> = 101111110 protected by generator G = 1011 (r = 3). Perform modulo-2 division of the received 9-bit frame by G (do NOT append zeros) and enter the 3-bit remainder.',
    answerSpec: {
      kind: 'binary',
      expected: '011',
      placeholder: 'e.g. 011',
    },
    workedSteps: [
      'Receiver divides received <D,R> = 101111110 directly by G = 1011 without zero-padding.',
      'Step at index 0: 1011 XOR 1011 = 0000 -> remaining bits are 000011110.',
      'Step at index 4: 1111 XOR 1011 = 0100 -> remaining bits are 000001000.',
      'Step at index 5: 1000 XOR 1011 = 0011 -> final 3-bit remainder = 011 (non-zero -> corrupted!).',
    ],
    explanation:
      'In verification mode (without appending r zeros), dividing 101111110 by 1011 leaves non-zero remainder 011, proving the frame suffered bit corruption in transit.',
    keyTakeaway: 'At the CRC receiver, divide <D,R> directly by G (no zero padding); non-zero remainder flags corruption.',
  },
  {
    id: 'H24',
    chapter: 'ch6',
    subtopic: 'CSMA/CD Minimum Frame Size',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 6.3 · Slide 31–33',
    question:
      'A 1 Gbps (10^9 bps) Ethernet CSMA/CD link spans d = 1,500 meters at signal propagation speed v = 2×10^8 m/s. What minimum frame size (in bytes) guarantees that a transmitting sender is still transmitting when a worst-case collision signal returns?',
    answerSpec: {
      kind: 'number',
      expected: '1875',
      numericValue: 1875,
      tolerance: 0.5,
      unit: 'bytes',
      placeholder: 'Enter bytes',
    },
    workedSteps: [
      'Condition for collision detection while still transmitting: t_trans >= 2 * t_prop = 2 * d / v.',
      '2 * t_prop = (2 * 1,500) / (2×10^8) = 1.5×10^-5 s = 15 microseconds.',
      'L_min (bits) = 15×10^-6 s * 10^9 bps = 15,000 bits.',
      'L_min (bytes) = 15,000 / 8 = 1,875 bytes.',
    ],
    explanation:
      'A sender must transmit for at least one round-trip propagation time (2*d/v = 15 µs). At 1 Gbps, 15 µs corresponds to 15,000 bits = 1,875 bytes (explaining why gigabit shared CSMA/CD needed carrier extension or switched full-duplex).',
    keyTakeaway: 'CSMA/CD minimum frame length L_min = (2 * d / v) * R (converted to bytes by / 8).',
  },
  {
    id: 'H25',
    chapter: 'ch6',
    subtopic: 'CSMA/CD Efficiency from Frame & Link Parameters',
    difficulty: 'hard',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 6.3 · Slide 33',
    question:
      'A shared 100 Mbps (10^8 bps) CSMA/CD LAN has maximum one-way propagation delay t_prop = 0.04 ms and transmits fixed 1,000-byte frames. Using Kurose & Ross’s approximation Eff = 1 / (1 + 5 * t_prop / t_trans), calculate channel efficiency (as a decimal to 4 decimal places).',
    answerSpec: {
      kind: 'number',
      expected: '0.2857',
      numericValue: 1 / 3.5,
      tolerance: 0.003,
      accepted: ['0.286', '2/7'],
      placeholder: 'e.g. 0.2857',
    },
    workedSteps: [
      'Frame size L = 1,000 bytes * 8 = 8,000 bits.',
      'Transmission time t_trans = 8,000 / 10^8 s = 8×10^-5 s = 0.08 ms.',
      'Eff = 1 / (1 + 5 * (0.04 / 0.08)) = 1 / (1 + 2.5) = 1 / 3.5 ≈ 0.2857.',
    ],
    explanation:
      'With t_trans = 0.08 ms and t_prop = 0.04 ms, the ratio t_prop / t_trans = 0.5, yielding efficiency 1 / (1 + 5 × 0.5) = 2/7 ≈ 0.2857 (28.57%).',
    keyTakeaway: 'CSMA/CD efficiency = 1 / (1 + 5 * t_prop / t_trans), approaching 1 as t_prop -> 0 or t_trans -> ∞.',
  },
];
