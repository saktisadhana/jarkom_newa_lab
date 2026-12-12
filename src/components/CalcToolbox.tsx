import React, { useEffect, useMemo, useState } from 'react';
import {
  analyzeCidr,
  computeAlohaEfficiency,
  computeCrcMod2,
  computeCsmaCdEfficiency,
  computeIpv4Fragments,
  computeMinFrameSizeBytes,
  computeRfc3439BufferMb,
  matchLongestPrefix,
} from '../engine/calcEngine';
import type { CalcToolType } from '../types/jarkom';

interface CalcToolboxProps {
  defaultTab?: CalcToolType;
  compact?: boolean;
}

type ToolTab = 'cidr' | 'fragment' | 'crc' | 'formula';

const TOOL_TABS: { id: ToolTab; label: string }[] = [
  { id: 'cidr', label: 'CIDR & LPM' },
  { id: 'fragment', label: 'IPv4 Fragmentation' },
  { id: 'crc', label: 'CRC Mod-2 XOR' },
  { id: 'formula', label: 'Ch 4–6 Formulas' },
];

export const CalcToolbox: React.FC<CalcToolboxProps> = ({
  defaultTab = 'cidr',
  compact = false,
}) => {
  const [tab, setTab] = useState<ToolTab>(defaultTab === 'none' ? 'cidr' : defaultTab);

  useEffect(() => {
    if (defaultTab && defaultTab !== 'none') {
      setTab(defaultTab);
    }
  }, [defaultTab]);

  // 1. CIDR & LPM state
  const [ipInput, setIpInput] = useState('192.168.10.222');
  const [prefixInput, setPrefixInput] = useState('26');
  const [lpmTargetIp, setLpmTargetIp] = useState('200.23.24.170');
  const [lpmRulesText, setLpmRulesText] = useState(
    '200.23.16.0/20 -> Link 0\n200.23.24.0/23 -> Link 1\n200.23.24.128/25 -> Link 2\n200.23.24.160/27 -> Link 3\n0.0.0.0/0 -> Link 4',
  );

  // 2. Fragmentation state
  const [datagramBytes, setDatagramBytes] = useState('3000');
  const [mtuBytes, setMtuBytes] = useState('1500');
  const [headerBytes, setHeaderBytes] = useState('20');

  // 3. CRC state
  const [crcData, setCrcData] = useState('10011');
  const [crcGen, setCrcGen] = useState('1011');
  const [crcVerifyMode, setCrcVerifyMode] = useState(false);

  // 4. Formulas state
  const [alohaN, setAlohaN] = useState('3');
  const [alohaP, setAlohaP] = useState('0.2');
  const [csmaProp, setCsmaProp] = useState('0.04');
  const [csmaTrans, setCsmaTrans] = useState('0.08');
  const [minDist, setMinDist] = useState('1500');
  const [minSpeed, setMinSpeed] = useState('200000000');
  const [minRateMbps, setMinRateMbps] = useState('1000');
  const [bufRtt, setBufRtt] = useState('250');
  const [bufGbps, setBufGbps] = useState('40');
  const [bufFlows, setBufFlows] = useState('625');
  const [decOctet, setDecOctet] = useState('170');

  const cidrResult = useMemo(
    () => analyzeCidr(ipInput, Number(prefixInput)),
    [ipInput, prefixInput],
  );

  const lpmResult = useMemo(() => {
    const parsed = lpmRulesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [cidrPart, ifacePart] = line.split('->').map((s) => s.trim());
        return { cidr: cidrPart ?? '', iface: ifacePart ?? 'eth?' };
      });
    return matchLongestPrefix(lpmTargetIp, parsed);
  }, [lpmTargetIp, lpmRulesText]);

  const fragResult = useMemo(
    () => computeIpv4Fragments(Number(datagramBytes), Number(mtuBytes), Number(headerBytes)),
    [datagramBytes, mtuBytes, headerBytes],
  );

  const crcResult = useMemo(
    () => computeCrcMod2(crcData, crcGen, !crcVerifyMode),
    [crcData, crcGen, crcVerifyMode],
  );

  const slottedEff = computeAlohaEfficiency(Number(alohaN), Number(alohaP), true);
  const pureEff = computeAlohaEfficiency(Number(alohaN), Number(alohaP), false);
  const csmaEff = computeCsmaCdEfficiency(Number(csmaProp), Number(csmaTrans));
  const minFrameBytes = computeMinFrameSizeBytes(
    Number(minDist),
    Number(minSpeed),
    Number(minRateMbps),
  );
  const bufMb = computeRfc3439BufferMb(Number(bufRtt), Number(bufGbps), Number(bufFlows));
  const decNum = Number(decOctet);
  const validByte = Number.isInteger(decNum) && decNum >= 0 && decNum <= 255;

  return (
    <div className="border border-[#DFDDD4] bg-[#FFFFFF]">
      {/* Tab Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDDD4] px-5 py-3.5">
        <div>
          <h3 className="text-sm font-bold text-[#111318]">
            Integrated Network Calculation Engine
          </h3>
          {!compact && (
            <p className="mt-0.5 text-xs text-[#4B5262]">
              Verify CIDR prefixes, IPv4 fragment offsets, mod-2 XOR CRC steps, ALOHA, and CSMA/CD bounds.
            </p>
          )}
        </div>

        <div className="flex flex-wrap border border-[#DFDDD4] divide-x divide-[#DFDDD4]">
          {TOOL_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[36px] px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'bg-white text-[#4B5262] hover:bg-[#F6F5F0] hover:text-[#111318]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Body */}
      <div className="p-5">
        {tab === 'cidr' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Subnet Analyzer */}
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                CIDR Subnet Analyzer
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-2">
                  <label className="block font-mono text-[11px] text-[#4B5262]">IPv4 Address</label>
                  <input
                    type="text"
                    value={ipInput}
                    onChange={(e) => setIpInput(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">Prefix (/n)</label>
                  <input
                    type="number"
                    min={0}
                    max={32}
                    value={prefixInput}
                    onChange={(e) => setPrefixInput(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                  />
                </div>
              </div>

              {cidrResult.valid ? (
                <div className="divide-y divide-[#EFECE4] border border-[#DFDDD4] font-mono text-xs">
                  <div className="flex justify-between px-3 py-2">
                    <span className="text-[#4B5262]">Subnet Mask</span>
                    <span className="font-semibold text-[#111318]">{cidrResult.maskIp}</span>
                  </div>
                  <div className="flex justify-between px-3 py-2">
                    <span className="text-[#4B5262]">Network ID</span>
                    <span className="font-bold text-[#1D4ED8]">{cidrResult.networkIp}</span>
                  </div>
                  <div className="flex justify-between px-3 py-2">
                    <span className="text-[#4B5262]">Broadcast IP</span>
                    <span className="font-semibold text-[#111318]">{cidrResult.broadcastIp}</span>
                  </div>
                  <div className="flex justify-between px-3 py-2">
                    <span className="text-[#4B5262]">Usable Range</span>
                    <span className="text-[#111318]">
                      {cidrResult.firstHostIp} – {cidrResult.lastHostIp}
                    </span>
                  </div>
                  <div className="flex justify-between px-3 py-2">
                    <span className="text-[#4B5262]">Total / Usable</span>
                    <span className="font-bold text-[#0F766E]">
                      {cidrResult.totalAddresses} / {cidrResult.usableHosts}
                    </span>
                  </div>
                  <div className="break-all bg-[#14171F] px-3 py-2 text-[11px] text-[#E5E7EB]">
                    BIN {cidrResult.ipBinary}
                  </div>
                </div>
              ) : (
                <p className="font-mono text-xs text-[#B91C1C]">{cidrResult.error}</p>
              )}
            </div>

            {/* LPM Matcher */}
            <div className="space-y-3 border-t border-[#EFECE4] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Longest Prefix Matching (LPM)
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">Destination IPv4</label>
                <input
                  type="text"
                  value={lpmTargetIp}
                  onChange={(e) => setLpmTargetIp(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">
                  Prefix Table (cidr -&gt; interface)
                </label>
                <textarea
                  rows={5}
                  value={lpmRulesText}
                  onChange={(e) => setLpmRulesText(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] p-2.5 font-mono text-xs text-[#111318]"
                />
              </div>
              <div className="flex items-center justify-between border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs">
                <span className="text-[#4B5262]">Matched Output:</span>
                <span className="font-bold text-[#1D4ED8]">
                  {lpmResult.matchedRule
                    ? `${lpmResult.matchedRule.iface} (${lpmResult.matchedRule.cidr})`
                    : 'No matching prefix'}
                </span>
              </div>
            </div>
          </div>
        )}

        {tab === 'fragment' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">Datagram (B)</label>
                <input
                  type="number"
                  value={datagramBytes}
                  onChange={(e) => setDatagramBytes(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">Link MTU (B)</label>
                <input
                  type="number"
                  value={mtuBytes}
                  onChange={(e) => setMtuBytes(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">IPv4 Header (B)</label>
                <input
                  type="number"
                  value={headerBytes}
                  onChange={(e) => setHeaderBytes(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
            </div>

            {fragResult.error ? (
              <p className="font-mono text-xs text-[#B91C1C]">{fragResult.error}</p>
            ) : (
              <>
                <div className="flex flex-wrap gap-4 border border-[#DFDDD4] bg-[#FAF9F6] px-3.5 py-2 font-mono text-xs text-[#111318]">
                  <span>
                    Max Payload / Frag: <strong>{fragResult.maxPayload} B</strong>
                  </span>
                  <span>
                    Fragment Count: <strong>{fragResult.fragments.length}</strong>
                  </span>
                </div>
                <div className="overflow-x-auto border border-[#DFDDD4]">
                  <table className="w-full text-left font-mono text-xs tabular-nums">
                    <thead className="border-b border-[#DFDDD4] bg-[#FAF9F6] text-[11px] uppercase text-[#4B5262]">
                      <tr>
                        <th className="px-3 py-2">Frag</th>
                        <th className="px-3 py-2">Total (B)</th>
                        <th className="px-3 py-2">Payload (B)</th>
                        <th className="px-3 py-2">MF</th>
                        <th className="px-3 py-2">Offset (8B units)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE4]">
                      {fragResult.fragments.map((f) => (
                        <tr key={f.index}>
                          <td className="px-3 py-2 font-bold">#{f.index}</td>
                          <td className="px-3 py-2">{f.totalBytes}</td>
                          <td className="px-3 py-2">{f.payloadBytes}</td>
                          <td className="px-3 py-2">{f.mf}</td>
                          <td className="px-3 py-2 font-bold text-[#1D4ED8]">{f.offsetUnits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'crc' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">
                  {crcVerifyMode ? 'Received <D,R>' : 'Data Bits D'}
                </label>
                <input
                  type="text"
                  value={crcData}
                  onChange={(e) => setCrcData(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#4B5262]">Generator G</label>
                <input
                  type="text"
                  value={crcGen}
                  onChange={(e) => setCrcGen(e.target.value)}
                  className="mt-1 w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#111318]"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => setCrcVerifyMode((v) => !v)}
                  className={`min-h-[36px] w-full border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                    crcVerifyMode
                      ? 'border-[#0F766E] bg-[#ECFDF5] text-[#0F766E]'
                      : 'border-[#DFDDD4] bg-[#FAF9F6] text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  {crcVerifyMode ? 'Receiver Check (no 0s)' : 'Sender Mode (+r zeros)'}
                </button>
              </div>
            </div>

            {crcResult.valid ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-5 border border-[#DFDDD4] bg-[#14171F] px-3.5 py-2.5 font-mono text-xs text-[#F3F4F6]">
                  <span>r = {crcResult.r} bits</span>
                  <span>
                    Remainder R = <strong className="text-[#93C5FD]">{crcResult.remainder}</strong>
                  </span>
                  {!crcVerifyMode && (
                    <span>
                      Transmitted &lt;D,R&gt; ={' '}
                      <strong className="text-[#6EE7B7]">{crcResult.transmitted}</strong>
                    </span>
                  )}
                </div>

                <div className="max-h-52 overflow-auto border border-[#DFDDD4]">
                  <table className="w-full text-left font-mono text-xs tabular-nums">
                    <thead className="border-b border-[#DFDDD4] bg-[#FAF9F6] text-[11px] uppercase text-[#4B5262]">
                      <tr>
                        <th className="px-3 py-1.5">Step</th>
                        <th className="px-3 py-1.5">Slice</th>
                        <th className="px-3 py-1.5">XOR With</th>
                        <th className="px-3 py-1.5">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE4]">
                      {crcResult.steps.map((s) => (
                        <tr key={s.step}>
                          <td className="px-3 py-1.5">#{s.step}</td>
                          <td className="px-3 py-1.5">{s.currentSlice}</td>
                          <td className="px-3 py-1.5 text-[#4B5262]">{s.xorWith}</td>
                          <td className="px-3 py-1.5 font-bold text-[#111318]">
                            {s.remainderAfter}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <p className="font-mono text-xs text-[#B91C1C]">{crcResult.error}</p>
            )}
          </div>
        )}

        {tab === 'formula' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* ALOHA */}
            <div className="space-y-2.5 border border-[#DFDDD4] bg-[#FAF9F6] p-4">
              <div className="font-mono text-xs font-bold uppercase text-[#111318]">
                Slotted &amp; Pure ALOHA Efficiency
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">Nodes N</label>
                  <input
                    type="number"
                    value={alohaN}
                    onChange={(e) => setAlohaN(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">Prob p</label>
                  <input
                    type="number"
                    step="0.05"
                    value={alohaP}
                    onChange={(e) => setAlohaP(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
              </div>
              <div className="border-t border-[#DFDDD4] pt-2 font-mono text-xs text-[#111318]">
                Slotted: <strong>{slottedEff.toFixed(4)}</strong> | Pure:{' '}
                <strong>{pureEff.toFixed(4)}</strong>
              </div>
            </div>

            {/* CSMA/CD Efficiency */}
            <div className="space-y-2.5 border border-[#DFDDD4] bg-[#FAF9F6] p-4">
              <div className="font-mono text-xs font-bold uppercase text-[#111318]">
                CSMA/CD Link Efficiency
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">t_prop (ms)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={csmaProp}
                    onChange={(e) => setCsmaProp(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">t_trans (ms)</label>
                  <input
                    type="number"
                    step="0.05"
                    value={csmaTrans}
                    onChange={(e) => setCsmaTrans(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2.5 py-1.5 font-mono text-xs"
                  />
                </div>
              </div>
              <div className="border-t border-[#DFDDD4] pt-2 font-mono text-xs text-[#111318]">
                Efficiency: <strong>{csmaEff.toFixed(4)}</strong> ({(csmaEff * 100).toFixed(2)}%)
              </div>
            </div>

            {/* CSMA/CD Min Frame Size */}
            <div className="space-y-2.5 border border-[#DFDDD4] bg-[#FAF9F6] p-4">
              <div className="font-mono text-xs font-bold uppercase text-[#111318]">
                CSMA/CD Minimum Frame Size
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">d (m)</label>
                  <input
                    type="number"
                    value={minDist}
                    onChange={(e) => setMinDist(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">v (m/s)</label>
                  <input
                    type="number"
                    value={minSpeed}
                    onChange={(e) => setMinSpeed(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">R (Mbps)</label>
                  <input
                    type="number"
                    value={minRateMbps}
                    onChange={(e) => setMinRateMbps(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
              </div>
              <div className="border-t border-[#DFDDD4] pt-2 font-mono text-xs text-[#111318]">
                L_min: <strong>{minFrameBytes.toFixed(2)} bytes</strong> (
                {(minFrameBytes * 8).toFixed(0)} bits)
              </div>
            </div>

            {/* RFC 3439 Buffer + Octet Converter */}
            <div className="space-y-2.5 border border-[#DFDDD4] bg-[#FAF9F6] p-4">
              <div className="font-mono text-xs font-bold uppercase text-[#111318]">
                RFC 3439 Buffer &amp; Octet Converter
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">RTT (ms)</label>
                  <input
                    type="number"
                    value={bufRtt}
                    onChange={(e) => setBufRtt(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">C (Gbps)</label>
                  <input
                    type="number"
                    value={bufGbps}
                    onChange={(e) => setBufGbps(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#4B5262]">Flows N</label>
                  <input
                    type="number"
                    value={bufFlows}
                    onChange={(e) => setBufFlows(e.target.value)}
                    className="mt-1 w-full border border-[#DFDDD4] bg-white px-2 py-1.5 font-mono text-xs"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DFDDD4] pt-2 font-mono text-xs text-[#111318]">
                <span>
                  Buffer B: <strong>{bufMb.toFixed(2)} MB</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  Octet:
                  <input
                    type="number"
                    min={0}
                    max={255}
                    value={decOctet}
                    onChange={(e) => setDecOctet(e.target.value)}
                    className="w-16 border border-[#DFDDD4] bg-white px-1.5 py-0.5 font-mono text-xs"
                  />
                  {validByte ? (
                    <strong>{decNum.toString(2).padStart(8, '0')}</strong>
                  ) : (
                    <span className="text-[#B91C1C]">0–255</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
