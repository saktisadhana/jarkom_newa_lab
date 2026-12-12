import type { JarkomQuestion } from '../types/jarkom';

export const QUESTIONS_MEDIUM: JarkomQuestion[] = [
  // ================= CHAPTER 4 (Medium: 6 MCQ + 3 Fill) =================
  {
    id: 'M01',
    chapter: 'ch4',
    subtopic: 'Switching Fabric Comparison',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 15–17',
    question:
      'What primary throughput bottleneck restricts first-generation memory-based routers compared to modern crossbar-switched routers?',
    options: [
      'Input ports must serialize variable IPv4 options using CPU interrupts before lookup',
      'Switch fabric queues experience multicast amplification that triples backplane signaling',
      'Every incoming packet crosses the shared system memory bus twice (into and out of RAM)',
      'Crossbar buses forbid parallel packet transfers even when source and destination ports are completely disjoint',
    ],
    correctIndex: 2,
    explanation:
      'In switching via memory, an arriving packet traverses the system bus into shared memory and then back out over the same memory bus to the output port, bounding switching speed by memory bandwidth (B/2 packets/s). Crossbars transfer multiple disjoint port pairs in parallel.',
    keyTakeaway: 'Switching via memory incurs two memory-bus crossings per packet; crossbars parallelize non-conflicting transfers.',
  },
  {
    id: 'M02',
    chapter: 'ch4',
    subtopic: 'Bus Fabric & HOL Blocking',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 16–20',
    question:
      'Suppose a router uses an N×N crossbar switch fabric running at line rate (1x). Under what condition does Head-of-Line (HOL) blocking occur at an input port?',
    options: [
      'When an output queue overflows RFC 3439 limits and triggers burst packet tail-drop discards',
      'When a queued front packet waiting on a busy output stalls trailing packets bound for idle outputs',
      'When two non-conflicting packets simultaneously request different idle output ports across the crossbar',
      'When TCAM hardware completes prefix lookup faster than the datagram header checksum recalculates',
    ],
    correctIndex: 1,
    explanation:
      'In FIFO input queuing, if the head-of-line packet waits because another input is currently forwarding to the same output port, all trailing packets in that same input queue wait too—even if their destination output ports are completely free.',
    keyTakeaway: 'HOL blocking occurs when a queued front packet waiting for a busy output blocks trailing packets bound for free outputs.',
  },
  {
    id: 'M03',
    chapter: 'ch4',
    subtopic: 'Datagram vs Virtual-Circuit Networks',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.1 · Slide 8–10 / EAS Bank',
    question:
      'Why do Virtual-Circuit (VC) networks translate VC numbers on a per-link basis at each switch instead of enforcing one global VC identifier from source to destination?',
    options: [
      'Because IPv4 checksums fail verification unless intermediate routers increment VC IDs',
      'Because datagram routers use VC swapping to prevent out-of-order segment arrival',
      'Because global VC numbers cannot traverse 802.1Q trunk links with 48-bit MAC headers',
      'Because per-link VC selection avoids global identifier coordination across routers',
    ],
    correctIndex: 3,
    explanation:
      'Changing the VC number on each link significantly simplifies connection setup: adjacent routers only agree on a locally free VC identifier rather than coordinating a single network-wide unused number across all routers.',
    keyTakeaway: 'Per-link VC number translation avoids global identifier negotiation during VC path setup.',
  },
  {
    id: 'M04',
    chapter: 'ch4',
    subtopic: 'Packet Scheduling Disciplines',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 24–27',
    question:
      'An output link of capacity R = 12 Mbps uses Weighted Fair Queuing (WFQ) across three active classes with weights w1 = 4, w2 = 2, and w3 = 2. All queues remain continuously backlogged. What guaranteed throughput does Class 1 receive?',
    options: [
      '4 Mbps',
      '6 Mbps',
      '8 Mbps',
      '3 Mbps',
    ],
    correctIndex: 1,
    explanation:
      'WFQ allocates bandwidth proportionally: share = R * w_i / sum(w_j). Sum of weights = 4 + 2 + 2 = 8. Class 1 gets 12 * (4 / 8) = 6 Mbps.',
    keyTakeaway: 'WFQ guaranteed bandwidth share = R * (w_i / sum of active weights).',
  },
  {
    id: 'M05',
    chapter: 'ch4',
    subtopic: 'IPv4 Header IHL & Fragment Fields',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 31–33 / EAS Bank',
    question:
      'Which IPv4 header field enables a receiving host to identify where the encapsulated transport payload begins even when variable IP options are present?',
    options: [
      'Protocol (8b)',
      'Ident (16b)',
      'Header Length (4b)',
      'DSCP (8b)',
    ],
    correctIndex: 2,
    explanation:
      'IPv4 options can expand the header beyond its default 20 bytes. The 4-bit Header Length (IHL, counted in 32-bit / 4-byte words) tells the receiver the exact offset where the IP payload begins.',
    keyTakeaway: 'IPv4 Header Length (IHL, in 4-byte words) marks where the header ends and transport payload starts.',
  },
  {
    id: 'M06',
    chapter: 'ch4',
    subtopic: 'NAT Traversal & Inbound Failure',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 44–46',
    question:
      'A web server sits at private address 10.0.0.5 port 80 behind a standard stateful home NAT router (public IP 138.76.29.7) with no static port forwarding rules. What happens when an external Internet client sends a packet directly to 138.76.29.7:80?',
    options: [
      'The NAT router drops the packet for lacking a matching WAN mapping',
      'The NAT router broadcasts an ARP request on 10.0.0.0/24 asking which host uses port 80',
      'The NAT router encapsulates the inbound datagram inside an IPv6 tunnel header to 10.0.0.5',
      'The NAT router floods the unmodified packet across all private LAN switch ports',
    ],
    correctIndex: 0,
    explanation:
      'Stateful NAT creates translation table mappings only when an internal host initiates outbound traffic (or when static port forwarding is configured). Unsolicited external traffic arriving at an unmapped WAN port cannot be translated and is dropped.',
    keyTakeaway: 'Unsolicited inbound packets to a NAT router fail unless static port forwarding or hole-punching exists.',
  },

  // ================= CHAPTER 5 (Medium: 6 MCQ + 2 Fill) =================
  {
    id: 'M07',
    chapter: 'ch5',
    subtopic: 'Dijkstra Route Oscillation',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 29–30',
    question:
      'In Link-State routing, what causes severe route oscillations when link costs are configured proportionally to carried link traffic load?',
    options: [
      'Bellman-Ford routers advertise Poisoned Reverse infinity values across 3-node cycles asynchronously',
      'BGP gateway routers flush AS-PATH tables whenever OSPF recalculates Area 0 link databases',
      'Every router switches onto currently idle paths in the next LSA round, oscillating traffic repeatedly',
      'OpenFlow switches recalculate RFC 3439 flow bounds whenever crossbars run at line rate',
    ],
    correctIndex: 2,
    explanation:
      'When link metrics depend on dynamic traffic volume, all routers observe one path is heavily loaded and the alternate is cheap, so everyone simultaneously shifts traffic to the cheap path—swapping congestion back and forth endlessly.',
    keyTakeaway: 'Load-dependent link costs can cause all LS routers to shift simultaneously, inducing route oscillations.',
  },
  {
    id: 'M08',
    chapter: 'ch5',
    subtopic: 'DV Good News vs Bad News & Loops',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 35–38 / EAS Bank',
    question:
      'Why does Distance-Vector routing suffer from slow convergence ("bad news travels slow") and count-to-infinity routing loops after a sudden link cost increase?',
    options: [
      'Routers must wait for centralized SDN controllers to issue modify-state messages',
      'Distance-Vector packets exceed Ethernet MTU limits and require reassembly per hop',
      'OSPF Area Border Routers suppress link-down LSAs whenever an intra-area link metric rises above 16',
      'Routers lack global topology awareness and keep trusting stale neighbor path costs',
    ],
    correctIndex: 3,
    explanation:
      'Because DV routers know only neighbor vectors rather than the full graph, two neighbors can bounce incremental estimates back and forth ("y thinks z reaches x via old cost, z thinks y reaches x") until reaching infinity.',
    keyTakeaway: 'Bad news travels slowly in DV because nodes lack global graph view and trust stale neighbor estimates.',
  },
  {
    id: 'M09',
    chapter: 'ch5',
    subtopic: 'Poisoned Reverse Limitation',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 38',
    question:
      'When does the Poisoned Reverse heuristic succeed in preventing Distance-Vector routing loops, and when does it fail?',
    options: [
      'It prevents 2-node direct ping-pong loops, but fails on multi-hop cycles involving 3 or more nodes',
      'It eliminates all multi-hop routing loops permanently, but fails when link metrics use static hop counts',
      'It suppresses loops inside hierarchical OSPF areas, but triggers count-to-infinity across external eBGP links',
      'It stops bad-news propagation across 3-node rings, but breaks shortest paths during link-cost decreases',
    ],
    correctIndex: 0,
    explanation:
      'Poisoned Reverse tells a neighbor "my distance to destination X is ∞" if my current route to X goes through that neighbor. This kills 2-node loops immediately, but cannot detect loops distributed across 3 or more routers.',
    keyTakeaway: 'Poisoned Reverse fixes 2-node DV loops, but fails on loops spanning 3 or more nodes.',
  },
  {
    id: 'M10',
    chapter: 'ch5',
    subtopic: 'Hierarchical OSPF Architecture',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.3 · Slide 45–46 / EAS Bank',
    question:
      'In Hierarchical OSPF, how must traffic flow between a router inside local Area 1 and a destination inside local Area 2, and why are areas structured this way?',
    options: [
      'Directly over internal switches linking Area 1 to Area 2 so Area 0 handles only BGP',
      'Via iBGP tunnels bypassing ABRs whenever AS-PATH exceeds one hop',
      'Through Area Border Routers and Backbone Area 0, isolating LSA floods per area for scale',
      'Through RIP border proxies so OSPF routers keep link databases under 15 total hops',
    ],
    correctIndex: 2,
    explanation:
      'Hierarchical OSPF organizes an AS into local areas interconnected by Backbone Area 0 through Area Border Routers (ABRs). Traffic between distinct areas routes via Area 0, keeping detailed LSA flooding localized per area.',
    keyTakeaway: 'Hierarchical OSPF routes inter-area traffic via ABRs and Backbone Area 0, scoping LSA floods for scale.',
  },
  {
    id: 'M11',
    chapter: 'ch5',
    subtopic: 'BGP Route Selection Tie-Breakers',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 57–58',
    question:
      'A router has two BGP routes to destination prefix 198.51.100.0/24 with IDENTICAL Local Preference values. Which attribute cascade determines the chosen route?',
    options: [
      'Shortest AS-PATH first, then lowest MED metric, then highest loopback',
      'Lowest IGP cost to NEXT-HOP, then longest AS-PATH, then lowest eBGP IP',
      'Highest AS-PATH length, then highest MED metric, then smallest origin code',
      'Shortest AS-PATH, then closest IGP NEXT-HOP (Hot-Potato), then BGP ID',
    ],
    correctIndex: 3,
    explanation:
      'After Local Preference (policy), BGP breaks ties using: (1) Shortest AS-PATH, (2) Closest NEXT-HOP router via intra-AS IGP metric (Hot-Potato routing to exit the local AS ASAP), and (3) BGP router ID.',
    keyTakeaway: 'BGP selection order: Local Pref -> Shortest AS-PATH -> Closest NEXT-HOP (Hot-Potato) -> Router ID.',
  },
  {
    id: 'M12',
    chapter: 'ch5',
    subtopic: 'NETCONF Transaction Workflow',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.7 · Slide 86–89 / EAS Bank',
    question:
      'Unlike traditional SNMP polling, how does a NETCONF network management server safely apply configuration changes across multiple routers using YANG data models?',
    options: [
      'It executes transactional RPC sessions (<lock>, <edit-config>, commit/validate, <unlock>) over SSH',
      'It broadcasts UDP SET traps to every neighbor in Area 0 without locking active forwarding tables',
      'It disables OSPF hello timers temporarily while rewriting MIB OIDs through unencrypted ICMP payloads',
      'It flushes local switch ARP caches before injecting OpenFlow flow-mod messages directly into line cards',
    ],
    correctIndex: 0,
    explanation:
      'NETCONF uses XML/RPC primitives over a secure transport (typically SSH) with locking (<lock>/<unlock>), candidate configuration validation, and atomic multi-device commit/rollback governed by YANG schemas.',
    keyTakeaway: 'NETCONF performs transactional RPC configuration (<lock>, <edit-config>, <unlock>) over SSH using YANG schemas.',
  },

  // ================= CHAPTER 6 (Medium: 6 MCQ + 2 Fill) =================
  {
    id: 'M13',
    chapter: 'ch6',
    subtopic: 'Local Reliable Delivery Rationale',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.1 · Slide 6–7 / EAS Bank',
    question:
      'Why do high-error wireless link protocols (such as 802.11 Wi-Fi) provide link-layer reliable delivery (local ACKs and retransmissions), whereas wired fiber Ethernet generally omits it?',
    options: [
      'Fiber Ethernet lacks CRC error detection hardware inside NICs and cannot spot corrupted frames',
      'Local ACKs repair frequent wireless errors on the noisy hop rather than slow end-to-end recovery',
      'Wireless access points drop IP datagrams unconditionally whenever destination MAC checksums differ',
      'Wired Ethernet relies on Token Passing schedules that mathematically guarantee zero losses',
    ],
    correctIndex: 1,
    explanation:
      'Wired fiber has negligible bit error rates, so rare errors are cheaply handled end-to-end by transport protocols. Wireless links have high error rates, making fast local hop-by-hop correction far more efficient.',
    keyTakeaway: 'Link-layer reliable delivery targets high-error links (wireless) to recover locally instead of slow end-to-end recovery.',
  },
  {
    id: 'M14',
    chapter: 'ch6',
    subtopic: '2D Even Parity Correction',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.2 · Slide 14–15',
    question:
      'How does Two-Dimensional (2D) Even Parity improve upon simple 1D single-bit parity when protecting a matrix of data bits?',
    options: [
      'Adding a single diagonal parity bit guarantees detection and recovery of 4-bit burst errors',
      'Multiplying row parities via mod-2 XOR eliminates the need for CRC frame check sequences',
      'Interleaved row and column parities pinpoint any single flipped bit for correction',
      'Computing two separate 1D checksums allows recovery whenever an entire row flips',
    ],
    correctIndex: 2,
    explanation:
      'In 2D parity, each row and each column carries a parity bit. A single bit flip simultaneously violates the parity of one row i and one column j, uniquely locating bit (i, j) so the receiver can flip it back.',
    keyTakeaway: '2D parity both detects and corrects any single-bit error via intersecting row and column parity failures.',
  },
  {
    id: 'M15',
    chapter: 'ch6',
    subtopic: 'CSMA/CD Binary Exponential Backoff',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.3 · Slide 31–32',
    question:
      'After an Ethernet adapter aborts a colliding transmission and sends a jam signal for its 3rd consecutive collision (m = 3), from what set of integers K does CSMA/CD draw its random backoff multiplier (in units of 512 bit-times)?',
    options: [
      '{0, 1, 2, 3}',
      '{0, 1, 2, ..., 7}',
      '{1, 2, 4, 8}',
      '{0, 1, 2, ..., 15}',
    ],
    correctIndex: 1,
    explanation:
      'In CSMA/CD Binary Exponential Backoff, after m collisions (capped at 10), the NIC picks K uniformly from {0, 1, ..., 2^m - 1}. For m = 3, 2^3 - 1 = 7, giving {0, 1, 2, ..., 7}.',
    keyTakeaway: 'CSMA/CD backoff picks K from {0, 1, ..., 2^min(m,10) - 1} and waits K * 512 bit-times.',
  },
  {
    id: 'M16',
    chapter: 'ch6',
    subtopic: 'Software-Modifiable MAC & Topology',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 39–40 / EAS Bank',
    question:
      'Which statement accurately characterizes 48-bit MAC addresses compared to hierarchical IPv4 addresses?',
    options: [
      'MAC addresses encode geographic LAN subnet prefixes so switches route across WAN hops without ARP',
      'MAC addresses must never be overridden by hypervisors because NIC hardware locks frame payloads',
      'MAC addresses remain preserved unchanged inside the frame header across multiple IPv4 router hops',
      'MAC addresses are flat, location-independent IDs that VMs can override in software',
    ],
    correctIndex: 3,
    explanation:
      'MAC addresses have a flat structure (like an SSN)—moving a NIC to another building keeps its MAC unchanged—and virtualization/privacy features allow OS/hypervisor software to override burned-in MACs.',
    keyTakeaway: 'MAC addresses are flat (location-independent) and can be software-configured for VMs and privacy.',
  },
  {
    id: 'M17',
    chapter: 'ch6',
    subtopic: 'Switch Filtering vs Flooding',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 50–52 / EAS Bank',
    question:
      'An Ethernet switch receives a frame on Port 2 whose destination MAC address already exists in its forwarding table mapped to Port 2. What action does the switch take?',
    options: [
      'It forwards the frame right back out Port 2 to ensure delivery on the connected hub segment',
      'It filters (drops) the frame because the destination already resides on the incoming segment',
      'It floods the frame out all active ports except Port 2 to trigger switch-table refresh timers',
      'It increments the 802.1Q VLAN priority field and encapsulates the frame toward the default gateway',
    ],
    correctIndex: 1,
    explanation:
      'When destination MAC equals the incoming interface in the switch table, the sender and receiver share the same LAN segment off Port 2; the destination already saw the signal, so the switch filters (drops) the frame.',
    keyTakeaway: 'If destination MAC matches the incoming port in the switch table, the switch filters (drops) the frame.',
  },
  {
    id: 'M18',
    chapter: 'ch6',
    subtopic: 'VLAN 802.1Q Tagging & Isolation',
    difficulty: 'medium',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 57–61',
    question:
      'How do port-based VLANs isolate broadcast traffic across a single physical switch, and how do hosts in VLAN 10 and VLAN 20 communicate?',
    options: [
      'VLAN switches silently translate unknown unicast frames across ports whenever 802.1Q tags exceed 100',
      'Each VLAN forms an isolated virtual broadcast domain requiring a router between VLANs',
      'Traffic between VLAN 10 and VLAN 20 crosses switch trunk ports directly using FF-FF-FF-FF-FF-FF',
      'Hosts swap 12-bit VLAN identifiers inside ARP cache replies without involving a default gateway router',
    ],
    correctIndex: 1,
    explanation:
      'VLANs logically partition one physical switch into separate Layer-2 broadcast domains. Even on the same chassis, frames never cross between VLAN 10 and VLAN 20 without passing through a router interface (often via a trunk link).',
    keyTakeaway: 'VLANs create separate broadcast domains; inter-VLAN communication always requires a Layer-3 router.',
  },

  // ================= MEDIUM FILL-INS (7 Calculation Questions) =================
  {
    id: 'M19',
    chapter: 'ch4',
    subtopic: 'CIDR Subnet Identification',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank',
    question:
      'Host A is configured as 192.168.10.222/26. Enter the exact network address (dotted decimal IP only, without /26) of the subnet to which Host A belongs.',
    answerSpec: {
      kind: 'ip',
      expected: '192.168.10.192',
      accepted: ['192.168.10.192/26'],
      placeholder: 'e.g. 192.168.10.x',
    },
    workedSteps: [
      '/26 gives block size 256 - 192 = 64 in the 4th octet.',
      'The four /26 subnets are .0, .64, .128, and .192.',
      '222 lies in range 192..255 (specifically hosts .193–.254, broadcast .255).',
      'Network address = 192.168.10.192.',
    ],
    explanation:
      'In a /26 block (mask 255.255.255.192), bitwise AND of 222 (11011110) with 192 (11000000) yields 192 (11000000), placing .222 inside 192.168.10.192/26.',
    keyTakeaway: 'Masking /26 splits a /24 block into boundaries at .0, .64, .128, and .192.',
  },
  {
    id: 'M20',
    chapter: 'ch4',
    subtopic: 'First Usable Gateway IP in Subnet',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank',
    question:
      'Subnet C occupies the address block 192.168.10.128/26. If the network designer assigns the first usable IP address in Subnet C to its router gateway interface, what IP address should be configured?',
    answerSpec: {
      kind: 'ip',
      expected: '192.168.10.129',
      placeholder: 'e.g. 192.168.10.x',
    },
    workedSteps: [
      'Subnet network ID = 192.168.10.128.',
      'Block size = 64 addresses -> range .128 to .191.',
      'Broadcast address = 192.168.10.191.',
      'First usable host IP = network ID + 1 = 192.168.10.129.',
    ],
    explanation:
      'Because .128 is reserved as the network identifier, the very first assignable unicast host IP in 192.168.10.128/26 is 192.168.10.129.',
    keyTakeaway: 'First usable host IP in any subnet (/30 or shorter) is always Network_ID + 1.',
  },
  {
    id: 'M21',
    chapter: 'ch4',
    subtopic: 'IPv4 Fragment Offset Calculation',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'fragment',
    slideRef: 'Ch 4.3 · Slide 33',
    question:
      'An IPv4 datagram of 3,000 bytes (20-byte header + 2,980-byte payload) traverses a link with MTU = 1,500 bytes. What is the Fragment Offset value (in 8-byte units) placed in the header of the 3rd (final) fragment?',
    answerSpec: {
      kind: 'number',
      expected: '370',
      numericValue: 370,
      tolerance: 0,
      unit: '8-byte units',
      placeholder: 'Enter integer offset',
    },
    workedSteps: [
      'Max data payload per fragment = floor((1500 - 20) / 8) * 8 = 1480 bytes.',
      'Fragment 1 carries bytes 0..1479 (1480 B), offset = 0, MF = 1.',
      'Fragment 2 carries bytes 1480..2959 (1480 B), offset = 1480/8 = 185, MF = 1.',
      'Fragment 3 carries remaining 20 B starting at byte 2960 -> offset = 2960 / 8 = 370 (MF = 0).',
    ],
    explanation:
      'The first two fragments carry 1480 + 1480 = 2960 bytes of the original payload. The 3rd fragment begins at byte 2960, giving Fragment Offset = 2960 / 8 = 370.',
    keyTakeaway: 'Fragment Offset records cumulative preceding payload bytes divided by 8.',
  },
  {
    id: 'M22',
    chapter: 'ch5',
    subtopic: 'Bellman-Ford Multi-Neighbor Min',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 33 / EAS Bank',
    question:
      'Node x reaches destination w only via neighbors y and z. Given link costs c(x,y) = 3, c(x,z) = 5, and current neighbor vectors Dy(w) = 4 and Dz(w) = 2, compute the updated cost Dx(w).',
    answerSpec: {
      kind: 'number',
      expected: '7',
      numericValue: 7,
      tolerance: 0,
      placeholder: 'Enter updated cost',
    },
    workedSteps: [
      'Route via y: c(x,y) + Dy(w) = 3 + 4 = 7.',
      'Route via z: c(x,z) + Dz(w) = 5 + 2 = 7.',
      'Dx(w) = min(7, 7) = 7.',
    ],
    explanation:
      'Both candidate paths via neighbor y (3 + 4) and neighbor z (5 + 2) tie at total cost 7, so Dx(w) evaluates to 7.',
    keyTakeaway: 'Always evaluate c(x,v) + Dv(w) across every neighbor v and take the true minimum.',
  },
  {
    id: 'M23',
    chapter: 'ch5',
    subtopic: 'ICMP Traceroute Probe Accounting',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.6 · Slide 79–80 / EAS Bank',
    question:
      'A traceroute run transmits 3 UDP probes per TTL increment along a path that traverses 5 intermediate routers before reaching the target end host (hop 6). How many ICMP Type 11 (Time Exceeded) messages are returned to the source in total?',
    answerSpec: {
      kind: 'number',
      expected: '15',
      numericValue: 15,
      tolerance: 0,
      unit: 'messages',
      placeholder: 'Enter integer count',
    },
    workedSteps: [
      'Probes with TTL = 1..5 expire at routers 1..5 -> 5 * 3 = 15 ICMP Type 11 (TTL Exceeded) messages.',
      'Probes with TTL = 6 arrive at the target end host (unlikely high UDP port) -> 3 ICMP Type 3 Code 3 (Port Unreachable) messages.',
      'Total Type 11 messages = 15.',
    ],
    explanation:
      'Each of the 5 intermediate routers expires 3 probes and replies with ICMP Type 11 (5 × 3 = 15). Only the final destination host replies with Type 3 Code 3.',
    keyTakeaway: 'Traceroute over k routers with p probes/hop yields k*p Type 11 replies and p final Type 3 Code 3 replies.',
  },
  {
    id: 'M24',
    chapter: 'ch6',
    subtopic: 'CRC 4-Bit Generator Remainder',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–19',
    question:
      'Calculate the 3-bit CRC remainder R for data D = 10011 and generator G = 1011 (r = 3). Enter the 3-bit binary remainder R.',
    answerSpec: {
      kind: 'binary',
      expected: '100',
      placeholder: 'e.g. 100',
    },
    workedSteps: [
      'Append r = 3 zero bits to D = 10011 -> dividend = 10011000.',
      'Step 1 (offset 0): 1001 XOR 1011 = 0010 -> dividend becomes 00101000.',
      'Step 2 (offset 2): 1010 XOR 1011 = 0001 -> dividend becomes 00001000.',
      'Offset 4 slice is 0100 (leading 0, skipped) -> final 3-bit remainder R = 100.',
    ],
    explanation:
      'Modulo-2 division of 10011000 by 1011 cancels at offsets 0 and 2, leaving 00001000; since bit 4 is 0, the final 3 bits form remainder R = 100.',
    keyTakeaway: 'Verify exact bit alignment on every XOR step using the integrated CRC Mod-2 calculator.',
  },
  {
    id: 'M25',
    chapter: 'ch6',
    subtopic: 'Pure ALOHA Efficiency Calculation',
    difficulty: 'medium',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 6.3 · Slide 29–30',
    question:
      'Three active nodes (N = 3) share an unslotted Pure ALOHA channel, each attempting transmission in a frame-time with probability p = 0.2. Calculate the Pure ALOHA efficiency S (round to 4 decimal places).',
    answerSpec: {
      kind: 'number',
      expected: '0.2458',
      numericValue: 0.24576,
      tolerance: 0.002,
      accepted: ['0.24576', '0.246'],
      placeholder: 'e.g. 0.2458',
    },
    workedSteps: [
      'Pure ALOHA vulnerable period spans 2 frame times -> S = N * p * (1 - p)^(2*(N - 1)).',
      'Substitute N = 3, p = 0.2: exponent = 2*(3 - 1) = 4.',
      'S = 3 * 0.2 * (0.8)^4 = 0.6 * 0.4096 = 0.24576 (≈ 0.2458).',
    ],
    explanation:
      'Without slot synchronization, collisions occur if another node transmits either during [t0-1, t0] or [t0, t0+1], doubling the interference exponent to 2(N-1) = 4.',
    keyTakeaway: 'Pure ALOHA S = N * p * (1 - p)^(2(N-1)) because its collision window is 2T.',
  },
];
