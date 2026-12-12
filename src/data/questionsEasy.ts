import type { JarkomQuestion } from '../types/jarkom';

export const QUESTIONS_EASY: JarkomQuestion[] = [
  // ================= CHAPTER 4 (Easy: 7 MCQ + 2 Fill) =================
  {
    id: 'E01',
    chapter: 'ch4',
    subtopic: 'Forwarding vs Routing',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.1 · Slide 4–7',
    question:
      'Within a router architecture, how does the per-packet forwarding operation in the data plane differ fundamentally from the routing operation in the control plane?',
    options: [
      'Forwarding maintains BGP peering across autonomous systems globally, while routing rewrites Ethernet MAC addresses locally',
      'Forwarding runs in software milliseconds using global topology maps, while routing executes in hardware nanoseconds locally',
      'Forwarding moves an arriving packet to an outgoing port via local lookup, while routing computes end-to-end network paths',
      'Forwarding periodically floods link-state advertisements to peers, while routing enforces weighted fair queue priorities',
    ],
    correctIndex: 2,
    explanation:
      'Data-plane forwarding is a fast, local per-router action (nanoseconds in hardware) that transfers an arriving packet to the appropriate output link. Control-plane routing is a network-wide process (milliseconds to seconds in software) that builds the forwarding tables.',
    keyTakeaway: 'Forwarding = local port-to-port transfer (data plane); Routing = network-wide path computation (control plane).',
  },
  {
    id: 'E02',
    chapter: 'ch4',
    subtopic: 'Shadow Copy Forwarding Table',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 11–12',
    question:
      'Why do high-speed routers store a shadow copy of the forwarding table directly inside each input port line card?',
    options: [
      'To enable decentralized per-packet local lookup without invoking the central routing processor repeatedly',
      'To cache encrypted TLS session keys for payload inspection prior to switch entry',
      'To let input ports bypass output scheduling queues when the switching fabric nears capacity',
      'To broadcast RIP route vectors across LAN ports whenever a link CRC mismatch occurs',
    ],
    correctIndex: 0,
    explanation:
      'Lookup at line speed requires decentralized match-plus-action processing on each input line card. Storing a local shadow copy avoids sending every packet to the slower central routing processor, eliminating a severe bottleneck.',
    keyTakeaway: 'Shadow forwarding tables at input ports allow line-rate lookup without invoking the central routing processor.',
  },
  {
    id: 'E03',
    chapter: 'ch4',
    subtopic: 'TCAM Lookup',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 13',
    question:
      'What architectural advantage does Ternary Content Addressable Memory (TCAM) give a hardware router input port during destination prefix lookup?',
    options: [
      'It stores dynamic ARP bindings across WAN links without timers',
      'It executes datagram reassembly inside DRAM before switching starts',
      'It converts 40-byte IPv6 headers into 20-byte IPv4 datagrams quickly',
      'It retrieves the longest matching prefix port in constant parallel lookup time',
    ],
    correctIndex: 3,
    explanation:
      'TCAM compares the packet destination address against all stored prefixes in parallel within a single hardware clock cycle, guaranteeing O(1) constant-time Longest Prefix Matching even with hundreds of thousands of routes.',
    keyTakeaway: 'TCAM performs parallel hardware comparison for constant-time prefix lookup regardless of table size.',
  },
  {
    id: 'E04',
    chapter: 'ch4',
    subtopic: 'IPv4 Header Checksum',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 32',
    question:
      'Why must every IPv4 router along an end-to-end path recompute the IPv4 header checksum before forwarding a datagram?',
    options: [
      'Because the router replaces the source IPv4 address with its own outgoing interface IP on every hop',
      'Because routers encrypt the variable IPv4 options field differently depending on the outgoing link MTU',
      'Because the IPv4 header checksum covers both the 20-byte IP header and the entire transport payload',
      'Because decrementing the 8-bit Time-To-Live (TTL) field alters header contents at every hop',
    ],
    correctIndex: 3,
    explanation:
      'Each router decrements the 8-bit TTL field by 1 to prevent routing loops. Because the IPv4 header checksum validates the header itself and TTL changed, the checksum must be updated at every hop (a task removed in IPv6).',
    keyTakeaway: 'TTL changes at every IPv4 router hop, forcing IPv4 header checksum recomputation.',
  },
  {
    id: 'E05',
    chapter: 'ch4',
    subtopic: 'IPv4 vs IPv6 Comparison',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 48–50',
    question:
      'Which combination of features was intentionally removed from the IPv6 header (compared to IPv4) to accelerate router packet processing?',
    options: [
      'Source address validation and next-header protocol demultiplexing fields',
      'Flow labeling classification and traffic class priority marking headers',
      'Header checksum and in-network router fragmentation',
      'Destination address encoding and hop-limit decrementing per router hop',
    ],
    correctIndex: 2,
    explanation:
      'IPv6 uses a fixed 40-byte header with no header checksum (relying on link-layer CRC and transport checksums) and forbids routers from fragmenting datagrams—only the source host fragments via Path MTU Discovery.',
    keyTakeaway: 'IPv6 eliminates the IP header checksum and intermediate-router fragmentation for faster 40-byte processing.',
  },
  {
    id: 'E06',
    chapter: 'ch4',
    subtopic: 'DHCP Discovery Broadcast',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 39–41',
    question:
      'Why does a newly connected host encapsulate its initial DHCP DISCOVER message inside a link-layer broadcast frame (FF-FF-FF-FF-FF-FF)?',
    options: [
      'Because the joining host lacks the IP and MAC address of any local DHCP server',
      'Because DHCP servers reject unicast Ethernet frames unless an IPv6 neighbor advertisement arrives first',
      'Because link-layer switches drop unicast frames whose source IP is configured as 127.0.0.1 loopback',
      'Because broadcast Ethernet frames bypass switch CRC verification to lower initial network join latency',
    ],
    correctIndex: 0,
    explanation:
      'At boot time, the joining host has no IP address (uses 0.0.0.0), knows no server IP (uses 255.255.255.255), and has no server MAC address—so Ethernet broadcast FF-FF-FF-FF-FF-FF ensures every local DHCP server receives the DISCOVER.',
    keyTakeaway: 'DHCP DISCOVER broadcasts at both L3 (255.255.255.255) and L2 (FF-FF-FF-FF-FF-FF) because server identity is unknown.',
  },
  {
    id: 'E07',
    chapter: 'ch4',
    subtopic: 'Subnet Definition',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 34–35',
    question:
      'In IPv4 addressing architecture, how is a single IP subnet formally defined?',
    options: [
      'A group of private devices located behind one NAT router sharing a public port translation table',
      'Device interfaces sharing an IP prefix and reachable without a router',
      'All endpoints manufactured with matching 48-bit organizationally unique hardware MAC prefixes',
      'Every host assigned to the same autonomous system number (ASN) under inter-domain BGP control',
    ],
    correctIndex: 1,
    explanation:
      'Interfaces belong to the same IP subnet if they share the same subnet prefix (network bits) and can physically reach each other directly via switches/links without traversing an intermediate Layer-3 router.',
    keyTakeaway: 'Interfaces in the same subnet share a prefix and reach one another without passing through a router.',
  },

  // ================= CHAPTER 5 (Easy: 7 MCQ + 1 Fill) =================
  {
    id: 'E08',
    chapter: 'ch5',
    subtopic: 'Control Plane Approaches',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.1 · Slide 5–8',
    question:
      'Which fundamental distinction separates traditional per-router control from Software-Defined Networking (SDN) logically centralized control?',
    options: [
      'Per-router control runs raw UDP over OpenFlow, whereas SDN runs Bellman-Ford in NIC firmware',
      'Per-router control forbids intra-AS shortest paths, whereas SDN eliminates IP subnet prefixes',
      'Per-router control relies solely on virtual circuits, whereas SDN omits local flow tables',
      'Per-router control runs local routing algorithms, whereas a remote SDN controller pushes flow tables',
    ],
    correctIndex: 3,
    explanation:
      'In per-router control, routing algorithm instances on every router exchange messages and build local forwarding tables. In SDN, a logically centralized controller computes routes and pushes flow tables down to data-plane switches.',
    keyTakeaway: 'Traditional routers run local routing algorithms; SDN separates a centralized controller that installs match-action tables.',
  },
  {
    id: 'E09',
    chapter: 'ch5',
    subtopic: 'LS vs DV Information Scope',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 14–15',
    question:
      'How do Link-State (LS) and Distance-Vector (DV) routing algorithms differ in the topological knowledge exchanged among routers?',
    options: [
      'LS floods full link-state topology globally, while DV shares cost vectors with neighbors',
      'LS exchanges hop-by-hop vector tables with neighbors, while DV broadcasts full link graphs globally',
      'LS updates routes only upon manual CLI lock commands, while DV relies on centralized SDN packet-in traps',
      'LS calculates paths using BGP AS-PATH attributes, while DV solves OSPF multi-area backbone graphs',
    ],
    correctIndex: 0,
    explanation:
      'Link-State routers broadcast link-state packets containing their attached link costs to every router in the network (global view). Distance-Vector routers exchange their current minimum-cost vector exclusively with directly connected neighbors.',
    keyTakeaway: 'Link-State floods global link topology to all nodes; Distance-Vector exchanges cost estimates only with neighbors.',
  },
  {
    id: 'E10',
    chapter: 'ch5',
    subtopic: 'Dijkstra Initialization',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 20–24',
    question:
      'At the initialization step (before entering the main loop) of Dijkstra’s Link-State algorithm executed at source node u, what is set for a node v that is NOT directly connected to u?',
    options: [
      'Node v enters the finalized set N\' immediately with an initial path distance D(v) = 1',
      'Distance D(v) is set to infinity (∞) because no direct edge exists',
      'Distance D(v) equals the sum of all incident link costs attached directly to neighbor ports',
      'Node v transmits a Poisoned Reverse infinity metric back toward u before graph relaxation starts',
    ],
    correctIndex: 1,
    explanation:
      'During Dijkstra initialization, N\' = {u}. For every neighbor v directly connected to u, D(v) = c(u,v). For every non-adjacent node w, D(w) is initialized to infinity (∞).',
    keyTakeaway: 'In Dijkstra initialization, adjacent nodes start with D(v) = c(u,v) and non-adjacent nodes start with D(v) = ∞.',
  },
  {
    id: 'E11',
    chapter: 'ch5',
    subtopic: 'RIP Metric & Hop Limit',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.3 · Slide 41',
    question:
      'Which path metric and infinity threshold does Routing Information Protocol (RIP) use for intra-AS routing?',
    options: [
      'Link bandwidth inverse, capped at a maximum valid cost of 65,535 per hop',
      'Round-trip propagation delay via ICMP echo, capped at 255 ms total',
      'Hop count metric, max 15 hops (16 = unreachable / infinity)',
      'Autonomous system path length (AS-PATH), with loop suppression above 32 hops',
    ],
    correctIndex: 2,
    explanation:
      'RIP is a Distance-Vector protocol that uses hop count (max 15 hops; 16 means unreachable) as its metric, which restricts RIP to relatively small autonomous systems.',
    keyTakeaway: 'RIP uses hop count (max 15 hops; metric 16 = unreachable / infinity).',
  },
  {
    id: 'E12',
    chapter: 'ch5',
    subtopic: 'OSPF Flooding Trigger',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.3 · Slide 43–44',
    question:
      'Under normal OSPF operation, what event immediately triggers a router to broadcast a Link-State Advertisement (LSA) to other routers in the area?',
    options: [
      'Receipt of an incoming UDP datagram whose destination port number exceeds 1024',
      'Expiration of an ARP cache entry on a LAN switch port',
      'Arrival of a remote peering session destined for an external BGP peer',
      'A link state or link cost change detected on any attached interface',
    ],
    correctIndex: 3,
    explanation:
      'OSPF routers flood LSAs whenever a connected link changes state or cost (as well as periodically every 30 minutes for robustness), keeping every router’s topological map synchronized.',
    keyTakeaway: 'OSPF floods LSAs immediately upon link-state or cost changes (and refreshes every 30 minutes).',
  },
  {
    id: 'E13',
    chapter: 'ch5',
    subtopic: 'eBGP vs iBGP',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 50–52',
    question:
      'In Border Gateway Protocol (BGP), what is the primary distinction between an eBGP session and an iBGP session?',
    options: [
      'eBGP carries OpenFlow match rules over UDP, whereas iBGP negotiates VLAN tags',
      'eBGP computes Dijkstra paths inside Area 0, whereas iBGP manages local subnet DHCP pools',
      'eBGP spans distinct autonomous systems, whereas iBGP distributes routes inside a single AS',
      'eBGP uses ICMP Type 11 probes for discovery, whereas iBGP modifies IPv4 TTL on bridges',
    ],
    correctIndex: 2,
    explanation:
      'External BGP (eBGP) runs between gateway routers in distinct ASes to exchange prefix reachability across domain boundaries. Internal BGP (iBGP) propagates those external routes to all routers within the same AS.',
    keyTakeaway: 'eBGP exchanges routes between different ASes; iBGP distributes them internally within one AS.',
  },
  {
    id: 'E14',
    chapter: 'ch5',
    subtopic: 'ICMP Ping Types',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.6 · Slide 78–79',
    question:
      'Which ICMP message type/code pair is transmitted by the `ping` utility and returned by a responsive destination host?',
    options: [
      'Type 11 Code 0 request, followed by Type 3 Code 3 reply',
      'Type 3 Code 1 outgoing host probe, followed by Type 8 Code 0 reply',
      'Type 0 Code 0 Echo Request probe, followed by Type 11 Code 0 reply',
      'Type 8 Code 0 Echo Request, followed by Type 0 Code 0 Echo Reply',
    ],
    correctIndex: 3,
    explanation:
      'Ping sends ICMP Type 8, Code 0 (Echo Request). If reachable and permitted, the target host replies with ICMP Type 0, Code 0 (Echo Reply). Type 11 Code 0 is TTL Exceeded.',
    keyTakeaway: 'Ping = Type 8 Code 0 (Echo Request) -> Type 0 Code 0 (Echo Reply).',
  },

  // ================= CHAPTER 6 (Easy: 6 MCQ + 2 Fill) =================
  {
    id: 'E15',
    chapter: 'ch6',
    subtopic: 'Link-Layer Node Definition',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.1 · Slide 3–4',
    question:
      'In Kurose & Ross Layer-2 terminology, which devices are classified as "nodes" communicating across links?',
    options: [
      'Only Layer-2 Ethernet switches and wireless APs excluding end hosts',
      'Exclusively edge routers configured with active OSPF peers',
      'Any device running a link-layer protocol (hosts, routers, switches, APs)',
      'Only client workstations equipped with globally routable IPv4 subnet masks',
    ],
    correctIndex: 2,
    explanation:
      'In link-layer terminology, any device that executes a link-layer protocol—including end hosts, routers, Ethernet switches, and Wi-Fi APs—is considered a node, while physical/wireless paths between adjacent nodes are links.',
    keyTakeaway: 'In Link Layer terminology, hosts, routers, switches, and APs are all nodes connected by links.',
  },
  {
    id: 'E16',
    chapter: 'ch6',
    subtopic: 'NIC Hardware Implementation',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.1 · Slide 8–9',
    question:
      'Where is the majority of the Link Layer protocol (framing, CRC check, and medium access) physically implemented in an end host?',
    options: [
      'Inside the Network Interface Card link-layer controller chip',
      'Inside user-space browser threads executing event callbacks',
      'Inside centralized SDN processors via northbound REST APIs',
      'Inside OS virtual memory tables prior to IPv4 fragmentation',
    ],
    correctIndex: 0,
    explanation:
      'Unlike higher layers implemented mostly in OS kernel/user software, the Link Layer is implemented primarily in a dedicated link-layer controller chip (hardware/firmware) inside the Network Interface Card (NIC).',
    keyTakeaway: 'Link-layer framing, MAC, and CRC are implemented primarily in hardware on the NIC controller.',
  },
  {
    id: 'E17',
    chapter: 'ch6',
    subtopic: 'Broadcast Channel MAC Purpose',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.3 · Slide 22–23',
    question:
      'What primary problem do Multiple Access Control (MAC) protocols solve on shared broadcast links?',
    options: [
      'Allocating globally unique CIDR supernets across tiered internet service providers',
      'Coordinating shared channel access to limit or resolve collisions',
      'Translating private RFC 1918 source ports into public addresses at border NAT gateways',
      'Compressing 48-bit MAC addresses into 16-bit MPLS labels prior to core label switching',
    ],
    correctIndex: 1,
    explanation:
      'When two or more nodes transmit simultaneously on a broadcast medium, their signals interfere (collide) and garble all frames. MAC protocols coordinate shared access to minimize or resolve collisions.',
    keyTakeaway: 'MAC protocols coordinate transmissions on shared broadcast media to prevent/resolve collisions.',
  },
  {
    id: 'E18',
    chapter: 'ch6',
    subtopic: 'Single Parity Limitation',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.2 · Slide 13–14',
    question:
      'Under a single even-parity scheme protecting a 7-bit data word (8 bits transmitted total), which bit-error pattern will ALWAYS go undetected?',
    options: [
      'Any 1-bit inversion affecting either the payload or the appended bit',
      'Any even number of bit flips (such as 2 or 4 simultaneous inversions)',
      'Any odd number of bit inversions occurring strictly inside the first three bits',
      'Any single bit inversion accompanied by a valid Ethernet preamble sequence',
    ],
    correctIndex: 1,
    explanation:
      'Single even parity keeps the count of 1s even. An odd number of bit flips alters parity and is caught, whereas an even number of flips (2, 4, 6...) preserves even parity and passes undetected.',
    keyTakeaway: 'Single parity detects odd numbers of bit errors but misses all even-count bit errors.',
  },
  {
    id: 'E19',
    chapter: 'ch6',
    subtopic: 'ARP Function & Scope',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 41–44',
    question:
      'What exact translation does the Address Resolution Protocol (ARP) perform, and within what network scope does it operate?',
    options: [
      'It resolves human-readable domain names into IPv4 addresses globally',
      'It translates private TCP port numbers into public sockets across AS borders',
      'It maps a next-hop IPv4 address to a 48-bit MAC address on the local LAN',
      'It maps 12-bit 802.1Q VLAN tags onto 20-bit MPLS labels in carrier cores',
    ],
    correctIndex: 2,
    explanation:
      'ARP maps a next-hop IPv4 address (on the same subnet) to its corresponding Layer-2 MAC address. Because ARP requests use L2 broadcast, routers do not forward ARP beyond the local LAN.',
    keyTakeaway: 'ARP maps IP -> MAC strictly within the same local LAN (routers do not forward ARP broadcasts).',
  },
  {
    id: 'E20',
    chapter: 'ch6',
    subtopic: 'Switch Self-Learning',
    difficulty: 'easy',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 50–51',
    question:
      'When an Ethernet switch receives an incoming frame on interface 3, which header field does it immediately inspect to record a new entry in its switch table?',
    options: [
      'The destination IPv4 subnet prefix',
      'The destination 48-bit MAC address',
      'The IPv4 Time-To-Live hop counter',
      'The source 48-bit MAC address',
    ],
    correctIndex: 3,
    explanation:
      'Ethernet switches are self-learning: whenever a frame arrives on port p, the switch learns that the sender (identified by its Source MAC address) is reachable via port p and resets its aging timer.',
    keyTakeaway: 'A switch learns MAC-to-port bindings from the SOURCE MAC address of incoming frames.',
  },

  // ================= EASY FILL-INS (5 Calculation Questions) =================
  {
    id: 'E21',
    chapter: 'ch4',
    subtopic: 'CIDR Usable Hosts Calculation',
    difficulty: 'easy',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank',
    question:
      'An administrator splits network 192.168.10.0/24 into four equal /26 subnets. How many usable host IP addresses does each /26 subnet provide?',
    answerSpec: {
      kind: 'number',
      expected: '62',
      numericValue: 62,
      tolerance: 0,
      unit: 'hosts',
      placeholder: 'Enter integer host count',
    },
    workedSteps: [
      'Prefix /26 leaves 32 - 26 = 6 host bits.',
      'Total addresses in a /26 block = 2^6 = 64.',
      'Subtract 2 reserved addresses (network ID and broadcast address): 64 - 2 = 62 usable hosts.',
    ],
    explanation:
      'Every /26 subnet spans 64 addresses (e.g., .0–.63), with the first address reserved as the network ID and the last as the subnet broadcast, leaving 62 usable host IPs.',
    keyTakeaway: 'Usable hosts in CIDR /p = 2^(32 - p) - 2 (for p <= 30).',
  },
  {
    id: 'E22',
    chapter: 'ch4',
    subtopic: 'Subnet Mask Decimal Value',
    difficulty: 'easy',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank',
    question:
      'A CIDR prefix of /25 yields a dotted-decimal subnet mask of 255.255.255.X. Enter the decimal value of X.',
    answerSpec: {
      kind: 'number',
      expected: '128',
      numericValue: 128,
      tolerance: 0,
      placeholder: '0–255',
    },
    workedSteps: [
      '/25 sets 25 leading bits to 1: 8 + 8 + 8 + 1 bits.',
      'The 4th octet has binary pattern 10000000.',
      '10000000 in binary equals 2^7 = 128 in decimal.',
    ],
    explanation:
      'One leading 1-bit in an 8-bit octet represents 2^7 = 128, so /25 corresponds to subnet mask 255.255.255.128.',
    keyTakeaway: 'Fourth-octet mask values follow cumulative powers of 2: /25=.128, /26=.192, /27=.224, /28=.240.',
  },
  {
    id: 'E23',
    chapter: 'ch5',
    subtopic: 'Bellman-Ford Equation Calculation',
    difficulty: 'easy',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 32–33 / EAS Bank',
    question:
      'Router x has two neighbors u and v with link costs c(x,u) = 2 and c(x,v) = 5. Neighbor distance vectors report Du(z) = 6 and Dv(z) = 4. Using the Bellman-Ford equation, compute Dx(z).',
    answerSpec: {
      kind: 'number',
      expected: '8',
      numericValue: 8,
      tolerance: 0,
      placeholder: 'Enter minimum cost',
    },
    workedSteps: [
      'Bellman-Ford: Dx(z) = min_v { c(x,v) + Dv(z) }.',
      'Via neighbor u: 2 + 6 = 8.',
      'Via neighbor v: 5 + 4 = 9.',
      'min(8, 9) = 8.',
    ],
    explanation:
      'Node x adds the direct link cost to each neighbor’s advertised cost to reach destination z and chooses the minimum: min(2 + 6, 5 + 4) = 8.',
    keyTakeaway: 'Bellman-Ford computes Dx(z) = min{ c(x,v) + Dv(z) } across all direct neighbors v.',
  },
  {
    id: 'E24',
    chapter: 'ch6',
    subtopic: 'CRC Remainder Calculation',
    difficulty: 'easy',
    format: 'fill',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–19',
    question:
      'Compute the 3-bit CRC remainder R when transmitting data D = 1101 using generator G = 1011 (r = 3). Enter the 3-bit binary remainder R.',
    answerSpec: {
      kind: 'binary',
      expected: '001',
      placeholder: 'e.g. 001',
    },
    workedSteps: [
      'Append r = 3 zero bits to D: dividend = 1101000.',
      '1101 XOR 1011 = 0110 -> bring down 0 -> 1100.',
      '1100 XOR 1011 = 0111 -> bring down 0 -> 1110.',
      '1110 XOR 1011 = 0101 -> bring down 0 -> 1010.',
      '1010 XOR 1011 = 0001 -> 3-bit remainder R = 001.',
    ],
    explanation:
      'Modulo-2 XOR long division (without carries or borrows) of 1101000 by 1011 leaves remainder R = 001, making the transmitted frame <D,R> = 1101001.',
    keyTakeaway: 'CRC sender appends r zero bits to D and uses modulo-2 XOR division by G (width r+1).',
  },
  {
    id: 'E25',
    chapter: 'ch6',
    subtopic: 'Slotted ALOHA Efficiency Calculation',
    difficulty: 'easy',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 6.3 · Slide 27–28',
    question:
      'Two active nodes (N = 2) contend on a Slotted ALOHA channel, and each node transmits in a given slot with probability p = 0.5. Calculate the channel efficiency S (decimal).',
    answerSpec: {
      kind: 'number',
      expected: '0.5',
      numericValue: 0.5,
      tolerance: 0.005,
      accepted: ['0.50', '1/2'],
      placeholder: 'e.g. 0.5',
    },
    workedSteps: [
      'Slotted ALOHA efficiency formula: S = N * p * (1 - p)^(N - 1).',
      'Substitute N = 2 and p = 0.5: S = 2 * 0.5 * (1 - 0.5)^1.',
      'S = 1 * 0.5 = 0.5 (50% successful slot utilization).',
    ],
    explanation:
      'With N = 2 nodes and optimal probability p = 1/N = 0.5, the probability that exactly one node transmits in a slot is 2 * 0.5 * 0.5 = 0.5.',
    keyTakeaway: 'Slotted ALOHA efficiency S = N * p * (1 - p)^(N-1), peaking at p = 1/N.',
  },
];
