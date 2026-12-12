import type { JarkomQuestion } from '../types/jarkom';

export const QUESTIONS_HOTS: JarkomQuestion[] = [
  // ================= CHAPTER 4 (HOTS: 5 MCQ + 3 Fill) =================
  {
    id: 'X01',
    chapter: 'ch4',
    subtopic: 'VLSM Allocation & Broadcast Boundary',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank #16–21',
    contextBlock:
      'Assigned blocks from 200.10.0.0/22:\n  Subnet 1: 200.10.0.0/24\n  Subnet 2: 200.10.1.0/26\n  Subnet 3: 200.10.1.64/26',
    question:
      'After allocating Subnets 1, 2, and 3 contiguously above, a host receives IP 200.10.1.78/26, while a separate admin queries the subnet broadcast of Subnet 2. Which evaluation is strictly accurate?',
    options: [
      'Host .1.78 belongs to Subnet 3 (usable .65–.126), and Subnet 2 broadcast is 200.10.1.63',
      'Host .1.78 is the broadcast address of Subnet 2, and Subnet 3 starts at 200.10.1.128',
      'Host .1.78 belongs to Subnet 2 (usable .1–.126), and Subnet 2 broadcast is 200.10.1.127',
      'Host .1.78 falls into an unallocated gap between Subnet 2 and Subnet 3 until /25 mask overrides it',
    ],
    correctIndex: 0,
    explanation:
      'Subnet 2 (200.10.1.0/26) spans .0 to .63, making 200.10.1.63 its broadcast. Subnet 3 (200.10.1.64/26) spans .64 to .127 (usable hosts .65–.126), so .78 is a valid usable host inside Subnet 3.',
    keyTakeaway: 'Adjacent /26 subnets occupy contiguous 64-address blocks (.0–.63, .64–.127, .128–.191, .192–.255).',
  },
  {
    id: 'X02',
    chapter: 'ch4',
    subtopic: 'Router Interfaces & Subnet Count',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 35 / EAS Bank',
    contextBlock:
      'Topology:\n  Switch S1 connects Hosts H1, H2, and Router R1-eth0.\n  Switch S2 connects Hosts H3, H4, and Router R1-eth1.\n  Point-to-point serial link connects R1-eth2 to R2-eth0.\n  Switch S3 connects Host H5 and Router R2-eth1.',
    question:
      'How many distinct IPv4 subnets exist in the topology above, and why must Router R1’s eth0 and eth1 interfaces receive addresses from different CIDR prefixes?',
    options: [
      'Three subnets; R1-eth0 and R1-eth1 share one prefix because switches strip L3 headers',
      'Five subnets; every switch port forms an independent /30 IPv4 subnet boundary',
      'Two subnets; point-to-point links between R1 and R2 do not count as subnets',
      'Four subnets; each router interface terminates a distinct broadcast domain and needs its own CIDR prefix',
    ],
    correctIndex: 3,
    explanation:
      'Detaching routers splits the topology into 4 isolated islands: (1) S1 LAN, (2) S2 LAN, (3) R1–R2 point-to-point link, and (4) S3 LAN. Every router interface belongs to a distinct IP subnet prefix.',
    keyTakeaway: 'Remove all routers conceptually to count IP subnets; every distinct router interface belongs to a separate subnet.',
  },
  {
    id: 'X03',
    chapter: 'ch4',
    subtopic: 'WFQ Minimum Delay & Buffer Interaction',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.2 · Slide 22–27',
    question:
      'Compare Strict Priority scheduling versus Weighted Fair Queuing (WFQ) on a congested 10 Gbps link carrying real-time voice (small, steady rate) and bulk file transfers (heavy bursts). Under what condition does Strict Priority harm bulk TCP flows severely?',
    options: [
      'WFQ drops high-priority voice packets unconditionally whenever link utilization drops below 50%',
      'Strict Priority recalculates RFC 3439 flow counts per packet, cutting link capacity to 1/N',
      'Continuous high-priority arrivals completely starve lower-priority queues of transmission slots',
      'Low-priority bulk flows preempt active high-priority voice packets via crossbar backpressure',
    ],
    correctIndex: 2,
    explanation:
      'Strict Priority always transmits from the highest-priority non-empty queue, which risks total starvation of lower-priority queues during heavy priority bursts. WFQ prevents starvation by guaranteeing every non-empty class a weighted fraction w_i / sum(w).',
    keyTakeaway: 'Strict Priority can starve lower classes; WFQ bounds minimum share to prevent starvation.',
  },
  {
    id: 'X04',
    chapter: 'ch4',
    subtopic: 'IPv4-over-IPv6 Tunneling Behavior',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 50–51',
    question:
      'An IPv6 datagram passes from IPv6 Router B across a sequence of legacy IPv4-only routers (C and D) before reaching IPv6 Router E via tunneling. How do routers C and D process the traversing packet?',
    options: [
      'They inspect the inner IPv6 Flow Label and decrement IPv6 Hop Limit on every hop across the tunnel',
      'They carry the IPv6 datagram as an IPv4 payload (Protocol 41) addressed to Router E',
      'They dynamically convert the 128-bit IPv6 destination address into a NAT-mapped public IPv4 socket pair',
      'They drop the packet unless IPv4 options carry a valid 802.1Q VLAN identifier linking Routers B and E',
    ],
    correctIndex: 1,
    explanation:
      'In IPv6 tunneling, entry router B encapsulates the complete IPv6 packet inside an IPv4 datagram addressed to exit router E (IPv4 Protocol field = 41). Intermediate IPv4-only routers C and D simply forward that outer IPv4 datagram normally without understanding IPv6.',
    keyTakeaway: 'Tunneling encapsulates an IPv6 datagram inside an IPv4 payload (Protocol 41) between tunnel entry and exit routers.',
  },
  {
    id: 'X05',
    chapter: 'ch4',
    subtopic: 'NAT Multi-Device Disambiguation',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 4.3 · Slide 44–46',
    question:
      'Two hosts behind a single NAT router—10.0.0.1 and 10.0.0.2—simultaneously open outbound connections from the exact same ephemeral source port 51000 to the exact same remote web server 128.119.40.186:80. How does the NAT router keep both return traffic streams separated?',
    options: [
      'It modifies IPv4 Identification fields so the server echoes each internal host index back',
      'It drops the second host’s outbound SYN packet until host 10.0.0.1 closes port 51000',
      'It assigns unique WAN ports in its NAT table and restores private IP/port on return',
      'It encodes each private IP inside an 802.1Q trunk tag stripped by the ISP gateway',
    ],
    correctIndex: 2,
    explanation:
      'Because the NAT router owns one public IP, it rewrites each internal (private_IP, private_port) pair to a unique external port on its WAN IP. Returning replies targeting port 6001 map back to 10.0.0.1:51000, while port 6002 maps back to 10.0.0.2:51000.',
    keyTakeaway: 'NAT disambiguates colliding internal source ports by mapping each session to a unique WAN source port.',
  },

  // ================= CHAPTER 5 (HOTS: 5 MCQ + 3 Fill) =================
  {
    id: 'X06',
    chapter: 'ch5',
    subtopic: 'Three-Node Poisoned Reverse Loop Failure',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 38',
    question:
      'Why does Poisoned Reverse fail to halt count-to-infinity in a 3-router triangle (x, y, z) when link (x, w) fails if y routes to w via x, and z routes to w via y?',
    options: [
      'Poisoned Reverse overrides only 1-hop broadcast links and cannot tag messages transmitted over OSPF Area 0 backbones',
      'Bellman-Ford resets Poisoned Reverse timers back to zero whenever an unpoisoned neighbor reports hop count 16',
      'x strips Poisoned Reverse flags during iBGP route reflection whenever Local Preference ties across gateways',
      'z only poisons y, so z still advertises a stale finite path toward x, creating a loop',
    ],
    correctIndex: 3,
    explanation:
      'Poisoned Reverse only hides a route from the immediate next hop. In a 3+ node ring/triangle, x can pick up a route via z that secretly loops back through y and x itself because z does not poison x.',
    keyTakeaway: 'Poisoned Reverse hides routes only from direct next-hop neighbors, failing on cycles of length >= 3.',
  },
  {
    id: 'X07',
    chapter: 'ch5',
    subtopic: 'BGP Policy vs Shortest AS-PATH Conflict',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 57–61',
    contextBlock:
      'AS-D learns two BGP routes to prefix P (inside AS-X):\n  Route 1 via peer AS-P (free peering): AS-PATH = [P, Q, R, X], Local-Pref = 200\n  Route 2 via provider AS-T (paid transit): AS-PATH = [T, X], Local-Pref = 100',
    question:
      'Which route does AS-D select in its BGP decision process, and what networking principle explains that choice?',
    options: [
      'Route 2 because BGP prioritizes the shortest AS-PATH ([T, X] = 2 hops) ahead of policy',
      'Route 2 because AS-T incurs a lower intra-AS OSPF IGP cost under Hot-Potato rules',
      'Route 1 because Local Preference (policy preference) strictly outranks AS-PATH length',
      'Both routes simultaneously because eBGP balances traffic proportionally to hop count',
    ],
    correctIndex: 2,
    explanation:
      'BGP is policy-driven first: Local Preference (Step 1) strictly overrides AS-PATH length (Step 2). Operators assign higher Local Preference to settlement-free peers/customers to avoid paying expensive transit fees even over longer AS paths.',
    keyTakeaway: 'BGP evaluates Local Preference BEFORE shortest AS-PATH; economic routing policy beats path length.',
  },
  {
    id: 'X08',
    chapter: 'ch5',
    subtopic: 'Traceroute Middle-Router Failure Signature',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.6 · Slide 79–80',
    question:
      'During a `traceroute` probe to remote destination S, hops 1 through 4 respond normally with IP addresses and RTTs, hop 5 displays `* * *` (timeouts), and hops 6 through 8 resume displaying normal router responses before reaching S at hop 9. What is the best diagnosis?',
    options: [
      'Router 5 dropped the forwarded probe due to an asymmetric BGP blackhole loop',
      'Host S blocked incoming UDP ports so hops 6–8 forged replies from ARP cache',
      'Probes at TTL = 5 lacked an 802.1Q tag and looped inside the campus switch',
      'Router 5 forwarded the probes onward normally, but suppressed its own ICMP Type 11 replies',
    ],
    correctIndex: 3,
    explanation:
      'Because hops 6–9 still respond cleanly, Router 5 IS forwarding packets onward normally! The `* * *` at hop 5 indicates Router 5 simply suppressed/rate-limited its own ICMP Time Exceeded (Type 11) error generation.',
    keyTakeaway: 'A `* * *` hop followed by normal downstream hops means that router forwards traffic fine but drops/rate-limits ICMP Type 11.',
  },
  {
    id: 'X09',
    chapter: 'ch5',
    subtopic: 'SDN Multi-Domain Table-Miss Overhead',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.5 · Slide 66–71',
    question:
      'A high-throughput campus network deploys reactive OpenFlow without pre-installed wildcard routes, forwarding every unseen flow’s first packet to a single remote SDN controller. Which operational bottleneck emerges first under a micro-flow SYN/port-scan flood?',
    options: [
      'Control-channel saturation and controller CPU exhaustion from massive `packet-in` misses before flow rules install',
      'Immediate RIP count-to-infinity metric inflation across every OSPF Area Border Router inside Area 0',
      'TCAM table compression errors forcing Layer-2 NICs to drop all subsequent incoming frames due to parity failures',
      'Automatic switch fallback to Pure ALOHA random backoff slots across all full-duplex fiber uplinks',
    ],
    correctIndex: 0,
    explanation:
      'Reactive per-microflow `packet-in` handling turns unexpected unique header floods into control-plane storms—saturating the switch-to-controller southbound channel and CPU while delaying legitimate `modify-state` installs.',
    keyTakeaway: 'Pure reactive OpenFlow risks controller/southbound saturation from massive `packet-in` flow-table misses.',
  },
  {
    id: 'X10',
    chapter: 'ch5',
    subtopic: 'DV Quiescent State & Triggered Asymmetric Cost',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 34–36',
    question:
      'Suppose all routers in a Distance-Vector network have converged into a quiescent state. Suddenly, link cost c(u, v) drops from 10 to 1, where previously D_u(v) = 8 via another neighbor w. Does router u immediately send triggered updates to its other neighbors, and why?',
    options: [
      'No, because DV routers transmit updates solely on rigid 60-second timeouts regardless of topology changes',
      'Yes, because u’s own minimum cost D_u(v) improved from 8 to 1 (and paths to other nodes via v may drop too)',
      'No, because u must wait until downstream neighbor w runs Dijkstra initialization and issues an LSA withdrawal',
      'Yes, but only to neighbor v via Poisoned Reverse so u continues forwarding through w to avoid loops',
    ],
    correctIndex: 1,
    explanation:
      'Wait: before the change, u’s distance to v was 8. Dropping c(u,v) from 10 to 1 directly lowers D_u(v) from 8 to 1! Whenever a router’s least-cost vector changes, it triggers updates to its neighbors—and good news spreads at 1 hop/round.',
    keyTakeaway: 'When a link drop lowers a node’s own least-cost entry (D_u(v): 8 -> 1), triggered DV updates immediately fire.',
  },

  // ================= CHAPTER 6 (HOTS: 6 MCQ + 3 Fill) =================
  {
    id: 'X11',
    chapter: 'ch6',
    subtopic: 'Day in the Life: DNS & ARP Dependency Sequence',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.7 · Slide 70–74 / EAS Bank',
    question:
      'A laptop boots onto a school Ethernet LAN, obtains its IP, subnet mask, DNS server IP (off-subnet), and default gateway IP via DHCP, and has an empty ARP cache. The user clicks `http://www.google.com`. What frame MUST cross the local LAN BEFORE the DNS Query UDP/IP packet can even leave the laptop NIC?',
    options: [
      'A unicast ARP Request sent directly to the remote Google web server MAC address',
      'A broadcast ARP Request asking for the 48-bit MAC address of the local default gateway router',
      'An ICMP Type 8 Ping transmitted to the off-subnet DNS server to unlock switch self-learning ports',
      'An 802.1Q trunk probe sent directly to the campus OSPF Area Border Router interface',
    ],
    correctIndex: 1,
    explanation:
      'Because the DNS server is off-subnet, the laptop must forward the DNS IP datagram to its first-hop default gateway router. Without the gateway’s MAC in the local ARP cache, the laptop must first broadcast an ARP Request for the gateway’s IP.',
    keyTakeaway: 'Before an off-subnet DNS query leaves the LAN, ARP must resolve the default gateway router’s MAC address.',
  },
  {
    id: 'X12',
    chapter: 'ch6',
    subtopic: 'Unlearned Broadcast Sniffing & Switch Flooding',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 41, 51–52 / EAS Bank',
    contextBlock:
      '4-Port Ethernet Switch (initially empty table):\n  Host A (Port 1) -> Broadcast Frame (Dst MAC FF-FF-FF-FF-FF-FF)\n  Host B (Port 2) listens passively in promiscuous mode.\n  Host C (Port 3) later sends a unicast reply to Host A.',
    question:
      'Trace what the switch learns and transmits across those two events. Which statement is strictly accurate?',
    options: [
      'Host B observes Host A’s broadcast frame, and Host C’s unicast reply is transmitted ONLY out Port 1 (not flooded)',
      'The switch floods both Host A’s broadcast and Host C’s reply out all ports because neither MAC triggers learning on broadcasts',
      'Host B never receives Host A’s frame because switches isolate broadcast MAC FF-FF-FF-FF-FF-FF to Port 1 unless VLANs match',
      'The switch filters Host C’s reply because Port 3 does not match Port 1’s recorded broadcast ingress interface',
    ],
    correctIndex: 0,
    explanation:
      'On Frame 1, the switch learns Host A -> Port 1 from A’s Source MAC and floods the broadcast to Ports 2, 3, 4 (so Host B receives it). On Frame 2, C sends unicast Dst=A; the switch already knows A -> Port 1 and forwards exclusively to Port 1 (learning C -> Port 3 too).',
    keyTakeaway: 'Switches learn Source MACs even from broadcast frames, allowing subsequent replies to be unicast-forwarded.',
  },
  {
    id: 'X13',
    chapter: 'ch6',
    subtopic: 'Corrupted Frames vs Switch Learning Pollution',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.1–6.4 · Slide 6–7, 50 / EAS Bank',
    question:
      'Suppose a switched Ethernet LAN experiences electromagnetic interference on Port 4 that flips bits inside the payload/header of an incoming frame. Why must the receiving switch/NIC discard frames failing CRC check instead of delivering them up or forwarding them onward?',
    options: [
      'To avoid propagating corrupted data upstream and polluting forwarding tables with bit-flipped bogus MAC entries',
      'Because dropping failed CRC frames triggers Ethernet CSMA/CD binary exponential backoff across full-duplex switches',
      'So the sender’s IPv4 router decrements TTL twice and transmits an ICMP Type 11 frame recovery advertisement',
      'Because link-layer frames failing CRC automatically convert into 802.1Q trunk control frames on adjacent ports',
    ],
    correctIndex: 0,
    explanation:
      'Allowing corrupted frames onward wastes downstream link bandwidth, risks poisoning switch forwarding tables with flipped source MACs, and delivers invalid bit patterns to higher layers—so CRC-failed frames are discarded immediately.',
    keyTakeaway: 'Dropping CRC-corrupted frames at Layer 2 stops invalid data propagation and protects switch learning integrity.',
  },
  {
    id: 'X14',
    chapter: 'ch6',
    subtopic: 'CRC Burst-Error Detection Guarantee',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–20',
    question:
      'An engineering specification selects an IEEE 802.3 CRC-32 generator polynomial (r = 32 check bits). Which class of contiguous burst errors is MATHEMATICALLY GUARANTEED to be detected 100% of the time?',
    options: [
      'Every contiguous burst error of length 32 bits or fewer (< r + 1 bits)',
      'Every non-contiguous random error pattern regardless of bit count up to MTU',
      'Only burst errors whose flipped bit count is strictly odd in aligned payloads',
      'Exclusively burst errors starting inside the 4-byte 802.1Q VLAN tag',
    ],
    correctIndex: 0,
    explanation:
      'An r-bit CRC (with non-zero constant term in G) mathematically guarantees detection of ANY burst error of length <= r bits (< r + 1 bits), plus all odd numbers of bit errors when (x+1) divides G, and ~1 - 2^-r of longer bursts.',
    keyTakeaway: 'An r-bit CRC detects 100% of burst errors spanning fewer than r + 1 contiguous bits.',
  },
  {
    id: 'X15',
    chapter: 'ch6',
    subtopic: 'ARP Spoofing & Switch-Router Separation',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.4 · Slide 41–44, 51',
    question:
      'On a flat switched LAN without VLANs or port security, malicious Host M sends forged gratuitous ARP replies claiming the Default Gateway IP maps to Host M’s MAC address. Why does this immediately intercept outgoing traffic from victims on the same switch?',
    options: [
      'ARP operates statelessly on local trust: victims cache M’s MAC, and the switch delivers frames to M',
      'The forged ARP reply alters OSPF Area 0 LSAs inside the gateway router so servers route via M',
      'Ethernet switches rewrite destination IPs dynamically whenever gratuitous ARP targets broadcast MAC',
      'Poisoned ARP entries bypass CRC verification on victim NICs, falling back to Pure ALOHA slots',
    ],
    correctIndex: 0,
    explanation:
      'ARP has no built-in cryptographic authentication: hosts accept unsolicited ARP replies and overwrite their IP->MAC cache entries. Victim frames destined off-subnet then carry M’s Destination MAC, which the switch faithfully delivers to M’s port.',
    keyTakeaway: 'ARP lacks authentication; forged IP-to-MAC replies poison local host caches while switches trust Destination MACs.',
  },
  {
    id: 'X16',
    chapter: 'ch6',
    subtopic: 'Datacenter Disjoint Multipath Architecture',
    difficulty: 'hots',
    format: 'mcq',
    calcTool: 'none',
    slideRef: 'Ch 6.6 · Slide 67–69',
    question:
      'Why do modern datacenter Clos / fat-tree switch topologies interconnect Top-of-Rack (ToR) switches to multiple Aggregation/Tier-1 switches via rich multipath meshes rather than a simple single-root Spanning Tree?',
    options: [
      'To convert internal rack server traffic flows into Layer-3 eBGP AS-PATH updates across neighboring racks',
      'To supply high bisection bandwidth and isolate link failures across active multipaths',
      'To restrict every server rack to 62 usable hosts using /26 CIDR aggregation masks inside NICs',
      'To permit Pure ALOHA contention resolution directly inside high-density optical datacenter backplanes',
    ],
    correctIndex: 1,
    explanation:
      'Classic Spanning Tree disables redundant paths to avoid L2 loops, wasting expensive links near the root. Clos / multipath datacenter fabrics maintain multiple disjoint active paths between tiers for high bisection throughput and fast fault tolerance.',
    keyTakeaway: 'Datacenter topologies use rich multipath meshes across ToR/Aggregation/Tier-1 switches for bandwidth and fault isolation.',
  },

  // ================= HOTS FILL-INS (9 Multi-Step Calculations) =================
  {
    id: 'X17',
    chapter: 'ch4',
    subtopic: 'RFC 3439 Router Buffer Sizing',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 4.2 · Slide 22',
    question:
      'Under RFC 3439 router queue dimensioning, a core router output interface runs at C = 40 Gbps (4×10^10 bps) with typical end-to-end RTT = 250 ms and N = 625 independent long-lived flows multiplexing the link. Using B = (RTT * C) / sqrt(N), calculate the required router buffer size B in Megabytes (using 1 MB = 10^6 bytes = 8×10^6 bits).',
    answerSpec: {
      kind: 'number',
      expected: '50',
      numericValue: 50,
      tolerance: 0.2,
      unit: 'MB',
      placeholder: 'Enter integer MB',
    },
    workedSteps: [
      'RFC 3439 formula: B_bits = (RTT_s * C_bps) / sqrt(N).',
      'Numerator RTT * C = 0.25 s * 40×10^9 bps = 10×10^9 bits = 10^10 bits.',
      'Denominator sqrt(625) = 25.',
      'B_bits = 10^10 / 25 = 4×10^8 bits.',
      'Convert to MB (1 MB = 8×10^6 bits): 4×10^8 / 8×10^6 = 50 MB.',
    ],
    explanation:
      'While the classic single-flow rule of thumb (RTT * C) demands 1,250 MB at 40 Gbps, statistical multiplexing across 625 flows reduces buffer requirement by a factor of sqrt(625) = 25 down to 50 MB.',
    keyTakeaway: 'RFC 3439 buffer sizing B = (RTT * C) / sqrt(N) shrinks required memory by sqrt(N) flows.',
  },
  {
    id: 'X18',
    chapter: 'ch4',
    subtopic: 'Multi-Stage VLSM Remainder & Broadcast',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'cidr',
    slideRef: 'Ch 4.3 · Slide 36 / EAS Bank',
    question:
      'An enterprise receives CIDR supernet 172.16.32.0/21. It allocates 172.16.32.0/22 to HQ, 172.16.36.0/23 to R&D, and 172.16.38.0/24 to Labs. The single remaining /24 block is split evenly into four /26 branch-office subnets (Branch 1..4 in numerical order). Enter the broadcast IP address of Branch 3.',
    answerSpec: {
      kind: 'ip',
      expected: '172.16.39.191',
      placeholder: 'e.g. 172.16.x.y',
    },
    workedSteps: [
      'Supernet 172.16.32.0/21 covers 8 Class-C-sized blocks: .32.0 through .39.255.',
      'HQ (/22) uses .32.0–.35.255 (4 blocks). R&D (/23) uses .36.0–.37.255 (2 blocks). Labs (/24) uses .38.0–.38.255.',
      'Remaining /24 block is 172.16.39.0/24.',
      'Splitting into four /26 subnets (size 64): Branch 1 (.0–.63), Branch 2 (.64–.127), Branch 3 (.128–.191), Branch 4 (.192–.255).',
      'Broadcast address of Branch 3 = 172.16.39.191.',
    ],
    explanation:
      'After HQ, R&D, and Labs consume .32 through .38, the final block is 172.16.39.0/24. Its 3rd /26 slice begins at .128 and spans 64 addresses (.128–.191), making 172.16.39.191 the broadcast address.',
    keyTakeaway: 'Track consumed /24 equivalents first (.32–.35, .36–.37, .38 -> leaves .39), then partition the remaining /24.',
  },
  {
    id: 'X19',
    chapter: 'ch4',
    subtopic: 'Two-Hop Cascaded Fragmentation Wire Bytes',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'fragment',
    slideRef: 'Ch 4.3 · Slide 33',
    question:
      'An IPv4 datagram of 4,220 bytes (20 B header + 4,200 B payload) leaves Source S and traverses Link 1 (MTU = 1,500 B), then ALL resulting fragments cross Link 2 (MTU = 800 B). Assuming standard 20 B IPv4 headers on every fragment, what TOTAL number of IPv4 bytes (headers + payloads combined) arrives at the destination?',
    answerSpec: {
      kind: 'number',
      expected: '4320',
      numericValue: 4320,
      tolerance: 0,
      unit: 'bytes',
      placeholder: 'Enter total bytes',
    },
    workedSteps: [
      'Link 1 (MTU = 1500 B -> max payload 1480 B) splits 4200 B payload into 3 fragments: 1480 B, 1480 B, and 1240 B.',
      'Link 2 (MTU = 800 B -> max payload floor((800 - 20)/8)*8 = 776 B) further fragments each of the 3 incoming fragments:',
      '  • 1480 B -> 776 B + 704 B (2 fragments).',
      '  • 1480 B -> 776 B + 704 B (2 fragments).',
      '  • 1240 B -> 776 B + 464 B (2 fragments).',
      'Total arriving fragments = 2 + 2 + 2 = 6. Total bytes = 4,200 payload + (6 × 20) header bytes = 4,320 bytes.',
    ],
    explanation:
      'The 4,200-byte original payload never changes, while cascading MTUs of 1,500 B and 800 B multiply the datagram into 6 final fragments, adding 6 × 20 = 120 bytes of IPv4 header overhead (4,320 bytes total).',
    keyTakeaway: 'Cascaded fragmentation preserves original payload sum while adding 20 header bytes per final fragment.',
  },
  {
    id: 'X20',
    chapter: 'ch5',
    subtopic: 'Dijkstra Cost Shift After Edge Degradation',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 22–28',
    contextBlock:
      'Graph:\n  c(u,v)=2, c(u,w)=5, c(u,x)=1, c(v,x)=2,\n  c(v,w)=3, c(x,w)=3, c(x,y)=1, c(w,y)=1, c(w,z)=5, c(y,z)=2',
    question:
      'Using the classic Kurose & Ross topology above, suppose link (x, y) suffers fiber degradation and fails completely (cost becomes ∞). Re-run Dijkstra from u: what is the NEW shortest-path cost D(z)?',
    answerSpec: {
      kind: 'number',
      expected: '7',
      numericValue: 7,
      tolerance: 0,
      placeholder: 'Enter new D(z)',
    },
    workedSteps: [
      'With (x,y) removed, y can only be reached via w (c(w,y) = 1).',
      'From u, best path to w: u->x->w (1+3 = 4) beats u->v->w (2+3 = 5) and u->w (5).',
      'From w (cost 4): direct w->z gives 4 + 5 = 9, whereas w->y->z gives 4 + 1 + 2 = 7.',
      'New shortest path u -> x -> w -> y -> z costs 1 + 3 + 1 + 2 = 7.',
    ],
    explanation:
      'Without the shortcut edge (x,y), traffic routes u->x->w (cost 4), detours through y (+1), and reaches z (+2) for a minimum total cost of 7 (instead of the pre-failure cost of 4).',
    keyTakeaway: 'When a critical Dijkstra link fails, recompute shortest paths to every intermediate hub—here w->y->z (3) still beats w->z (5).',
  },
  {
    id: 'X21',
    chapter: 'ch5',
    subtopic: 'Distance-Vector Bad-News Loop Termination Round',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.2 · Slide 36–37',
    contextBlock:
      '3-Node Network: c(y,z)=1, c(x,z)=10. Initially c(x,y)=2 so Dy(x)=2 and Dz(x)=3.\nLink c(x,y) suddenly jumps to 60 (Poisoned Reverse is OFF).',
    question:
      'In Round 1, y updates Dy(x) = 1 + 3 = 4; in Round 2, z updates Dz(x) = min(10, 1 + 4) = 5; nodes alternate one update per round (y on odd rounds, z on even rounds). At which round number t does router z finally switch onto direct link c(x,z) = 10 because 1 + Dy(x) strictly exceeds 10?',
    answerSpec: {
      kind: 'number',
      expected: '8',
      numericValue: 8,
      tolerance: 0,
      unit: 'round',
      placeholder: 'Enter round t',
    },
    workedSteps: [
      'Round 1 (y): Dy(x) = 1 + 3 = 4.',
      'Round 2 (z): Dz(x) = min(10, 1 + 4) = 5.',
      'Round 3 (y): Dy(x) = min(60, 1 + 5) = 6; Round 4 (z): Dz(x) = 7.',
      'Round 5 (y): Dy(x) = 8; Round 6 (z): Dz(x) = 9.',
      'Round 7 (y): Dy(x) = 10.',
      'Round 8 (z): 1 + Dy(x) = 11 > 10 -> z switches to direct link c(z,x) = 10.',
    ],
    explanation:
      'With c(x,z) = 10 and alternating updates, Dy(x) climbs 4 (R1) -> 6 (R3) -> 8 (R5) -> 10 (R7), and Dz(x) climbs 5 (R2) -> 7 (R4) -> 9 (R6). At Round 8, 1 + Dy(x) = 11 > 10, so z unambiguously switches to direct link c(z,x) = 10.',
    keyTakeaway: 'Bad-news count-to-infinity persists until the bouncing cost strictly exceeds the backup path metric.',
  },
  {
    id: 'X22',
    chapter: 'ch5',
    subtopic: 'BGP Hot-Potato + Local Pref + IGP Path Decision',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 5.4 · Slide 56–58',
    contextBlock:
      'AS1 receives three BGP routes for prefix 203.0.113.0/24 at Router R1:\n  via Gateway G1: Local-Pref=100, AS-PATH=[AS2, AS5], IGP cost(R1,G1)=2\n  via Gateway G2: Local-Pref=150, AS-PATH=[AS3, AS4, AS5], IGP cost(R1,G2)=9\n  via Gateway G3: Local-Pref=150, AS-PATH=[AS3, AS4, AS5], IGP cost(R1,G3)=4',
    question:
      'Applying BGP’s standard decision tie-breaker rules strictly in order, which gateway router (G1, G2, or G3) does R1 place in its forwarding table for 203.0.113.0/24?',
    answerSpec: {
      kind: 'text',
      expected: 'G3',
      accepted: ['Gateway G3'],
      placeholder: 'G1, G2, or G3',
    },
    workedSteps: [
      'Rule 1 (Highest Local Preference): G2 and G3 tie at 150, beating G1 (100) despite G1’s shorter AS-PATH.',
      'Rule 2 (Shortest AS-PATH): G2 and G3 both have AS-PATH length 3 -> still tied.',
      'Rule 3 (Hot-Potato / Closest IGP NEXT-HOP): IGP cost(R1, G3) = 4 < IGP cost(R1, G2) = 9 -> G3 wins.',
    ],
    explanation:
      'G1 fails Rule 1 despite its shorter 2-hop AS-PATH. Between G2 and G3 (tied on Local Pref = 150 and AS-PATH length = 3), Hot-Potato routing selects G3 for its lower intra-AS OSPF cost (4 vs 9).',
    keyTakeaway: 'Trace BGP rules strictly in order: Local Preference -> AS-PATH length -> Hot-Potato (IGP cost to NEXT-HOP).',
  },
  {
    id: 'X23',
    chapter: 'ch6',
    subtopic: 'CRC-4 Generator Check Bits Calculation',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'crc',
    slideRef: 'Ch 6.2 · Slide 17–19',
    question:
      'Using generator G = 10011 (degree r = 4), compute the 4-bit CRC remainder R for payload D = 1101011011. Enter the exact 4-bit binary remainder R.',
    answerSpec: {
      kind: 'binary',
      expected: '1110',
      placeholder: '4 binary bits e.g. 1110',
    },
    workedSteps: [
      'Append r = 4 zero bits to D: dividend = 11010110110000 (14 bits).',
      'Divide modulo-2 (XOR) by 5-bit G = 10011.',
      'After stepping through all 10 data positions, the final 4-bit remainder R = 1110.',
      'Transmitted frame <D,R> = 11010110111110.',
    ],
    explanation:
      'Step-by-step modulo-2 XOR division of 11010110110000 by 10011 leaves 4-bit remainder 1110 (verifiable step-by-step in the CRC Mod-2 calculator).',
    keyTakeaway: 'A (r+1)-bit generator always yields an r-bit remainder R.',
  },
  {
    id: 'X24',
    chapter: 'ch6',
    subtopic: 'Maximum CSMA/CD Cable Distance',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'formula',
    slideRef: 'Ch 6.3 · Slide 31–33',
    question:
      'IEEE 802.3 fixes the Ethernet minimum frame length at 64 bytes (512 bits). Suppose you tried operating half-duplex CSMA/CD (no carrier extension) at R = 1 Gbps (10^9 bps) with propagation speed v = 2×10^8 m/s. What is the MAXIMUM one-way cable distance d (in meters) before collision detection fails?',
    answerSpec: {
      kind: 'number',
      expected: '51.2',
      numericValue: 51.2,
      tolerance: 0.2,
      unit: 'm',
      placeholder: 'Enter distance in meters',
    },
    workedSteps: [
      'Minimum frame transmission slot time t_trans = 512 bits / 10^9 bps = 0.512 µs = 5.12×10^-7 s.',
      'CSMA/CD requires round-trip propagation 2 * d / v <= t_trans.',
      'd_max = (v * t_trans) / 2 = (2×10^8 * 5.12×10^-7) / 2 = 51.2 meters.',
    ],
    explanation:
      'Scaling bit rate from 10 Mbps to 1 Gbps shrinks the 512-bit slot time 100× to 0.512 µs, shrinking the collision diameter to just 51.2 meters (whereas 10 Mbps reached 5,120 m theoretically / 2,500 m standard).',
    keyTakeaway: 'Higher bit rates compress L_min/R, cutting CSMA/CD maximum cable reach linearly unless minimum frame size increases.',
  },
  {
    id: 'X25',
    chapter: 'ch6',
    subtopic: 'Day-in-the-Life Multi-Hop L2 Rewrites & ARP Count',
    difficulty: 'hots',
    format: 'fill',
    calcTool: 'none',
    slideRef: 'Ch 6.7 · Slide 70–74',
    contextBlock:
      'Path: Laptop L -> [Switch S1] -> Gateway Router R1 -> [ISP Switch S2] -> Core Router R2 -> Server S\nAssume ALL local ARP caches on L, R1, and R2 are completely EMPTY at boot.\nA single HTTP request datagram travels end-to-end from L to S (after DHCP and DNS already completed, or trace just one fresh empty-cache trip from L to S).',
    question:
      'Suppose L already knows S’s IP address and all hosts/routers (L, R1, R2) start with EMPTY ARP caches for the link hops. Because Ethernet switches S1 and S2 operate transparently at Layer 2, how many distinct IP-to-MAC ARP Request broadcasts occur along L -> R1 -> R2 -> S for that first datagram?',
    answerSpec: {
      kind: 'number',
      expected: '3',
      numericValue: 3,
      tolerance: 0,
      unit: 'ARP broadcasts',
      placeholder: 'Enter integer count',
    },
    workedSteps: [
      'Layer-2 switches (S1, S2) operate purely on MAC frames and NEVER terminate or issue ARP.',
      'Hop 1 (Subnet L->R1): Laptop L broadcasts ARP Request for R1’s LAN IP.',
      'Hop 2 (Subnet R1->R2): Router R1 broadcasts ARP Request over Switch S2 for R2’s WAN IP.',
      'Hop 3 (Subnet R2->S): Router R2 broadcasts ARP Request for Server S’s IP.',
      'Total distinct ARP Request broadcasts = 3 (one per L3 broadcast segment traversed).',
    ],
    explanation:
      'Every Layer-3 subnet hop bounded by routers/hosts requires resolving the next-hop MAC via ARP when caches start empty. Layer-2 switches do not have IP interfaces in the forwarding path and pass ARP broadcasts transparently, giving 3 ARP resolutions across L -> R1 -> R2 -> S.',
    keyTakeaway: 'ARP runs once per L3 hop with an empty cache; transparent L2 switches do NOT introduce extra ARP boundaries.',
  },
];
