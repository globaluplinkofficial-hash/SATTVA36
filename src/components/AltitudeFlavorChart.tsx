import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { TEAS, TeaProduct } from '../data/teas';
import { Mountain, Sparkles, Filter, Info } from 'lucide-react';

interface FlavorDataPoint {
  elevation: number;
  maltBody: number;      // Heavy malt/tannins (low altitude)
  muscatelFruit: number; // Apricot & muscatel (mid altitude)
  floralHoney: number;   // Ethereal floral oils & honey (high altitude)
  mineralPine: number;   // Alpine pine & crisp mineral (high alpine)
  orchidSubtlety: number;// Orchid & snow pear (cloud peak)
}

const FLAVOR_SPECTRUM_DATA: FlavorDataPoint[] = [
  { elevation: 0,    maltBody: 90, muscatelFruit: 10, floralHoney: 15, mineralPine: 5,  orchidSubtlety: 5 },
  { elevation: 1000, maltBody: 80, muscatelFruit: 25, floralHoney: 25, mineralPine: 10, orchidSubtlety: 10 },
  { elevation: 1400, maltBody: 75, muscatelFruit: 35, floralHoney: 35, mineralPine: 15, orchidSubtlety: 15 },
  { elevation: 1850, maltBody: 65, muscatelFruit: 55, floralHoney: 45, mineralPine: 25, orchidSubtlety: 25 }, // Dhankuta
  { elevation: 2050, maltBody: 45, muscatelFruit: 85, floralHoney: 60, mineralPine: 35, orchidSubtlety: 40 }, // Panchthar
  { elevation: 2100, maltBody: 35, muscatelFruit: 75, floralHoney: 70, mineralPine: 50, orchidSubtlety: 55 }, // Taplejung
  { elevation: 2200, maltBody: 25, muscatelFruit: 60, floralHoney: 80, mineralPine: 75, orchidSubtlety: 70 }, // Mustang
  { elevation: 2400, maltBody: 15, muscatelFruit: 45, floralHoney: 95, mineralPine: 85, orchidSubtlety: 92 }, // Ilam Cloud Peak
  { elevation: 2800, maltBody: 10, muscatelFruit: 30, floralHoney: 85, mineralPine: 90, orchidSubtlety: 85 },
  { elevation: 3200, maltBody: 5,  muscatelFruit: 15, floralHoney: 70, mineralPine: 95, orchidSubtlety: 75 },
];

const FLAVOR_SERIES = [
  { key: 'floralHoney',    label: 'Floral & Honey Oils', color: '#138e3a', strokeWidth: 2.5 },
  { key: 'orchidSubtlety', label: 'Orchid & Snow Pear',  color: '#8b5cf6', strokeWidth: 2.5 },
  { key: 'muscatelFruit',  label: 'Muscatel & Apricot',  color: '#d4af37', strokeWidth: 2.5 },
  { key: 'mineralPine',    label: 'Alpine Pine & Mineral',color: '#0284c7', strokeWidth: 2 },
  { key: 'maltBody',       label: 'Rich Malt & Tannins', color: '#b45309', strokeWidth: 2 },
] as const;

interface AltitudeFlavorChartProps {
  currentAltitude: number;
  onAltitudeChange: (altitude: number) => void;
  onSelectTea?: (tea: TeaProduct) => void;
}

export const AltitudeFlavorChart: React.FC<AltitudeFlavorChartProps> = ({
  currentAltitude,
  onAltitudeChange,
  onSelectTea,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 320 });
  const [hoveredFlavor, setHoveredFlavor] = useState<string | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<Record<string, boolean>>({
    floralHoney: true,
    orchidSubtlety: true,
    muscatelFruit: true,
    mineralPine: true,
    maltBody: true,
  });

  // Handle Container Resizing
  useEffect(() => {
    if (!containerRef.current) return;

    const observeTarget = containerRef.current;
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || !entries[0]) return;
      const { width } = entries[0].contentRect;
      const calculatedHeight = Math.max(260, Math.min(360, Math.round(width * 0.45)));
      setDimensions({ width: Math.max(320, width), height: calculatedHeight });
    });

    resizeObserver.observe(observeTarget);
    return () => resizeObserver.disconnect();
  }, []);

  // Draw D3 Chart
  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous renders

    const { width, height } = dimensions;
    const margin = { top: 30, right: 35, bottom: 45, left: 45 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    if (innerWidth <= 0 || innerHeight <= 0) return;

    // Scales
    const xScale = d3.scaleLinear()
      .domain([0, 3200])
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([innerHeight, 0]);

    // Root Group
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Gridlines
    const yGrid = d3.axisLeft(yScale)
      .ticks(5)
      .tickSize(-innerWidth)
      .tickFormat(() => '');

    g.append('g')
      .attr('class', 'grid')
      .call(yGrid)
      .selectAll('line')
      .attr('stroke', '#1a1a18')
      .attr('stroke-opacity', 0.06)
      .attr('stroke-dasharray', '3,3');

    // Gradient Fills
    FLAVOR_SERIES.forEach((s) => {
      const gradient = svg.append('defs')
        .append('linearGradient')
        .attr('id', `grad-${s.key}`)
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '0%').attr('y2', '100%');

      gradient.append('stop')
        .attr('offset', '0%')
        .attr('stop-color', s.color)
        .attr('stop-opacity', 0.25);

      gradient.append('stop')
        .attr('offset', '100%')
        .attr('stop-color', s.color)
        .attr('stop-opacity', 0.0);
    });

    // Draw Flavor Areas & Lines
    FLAVOR_SERIES.forEach((s) => {
      if (!visibleSeries[s.key]) return;

      const isHovered = hoveredFlavor === s.key;
      const opacity = hoveredFlavor ? (isHovered ? 1 : 0.2) : 0.85;

      const areaGen = d3.area<FlavorDataPoint>()
        .x((d) => xScale(d.elevation))
        .y0(innerHeight)
        .y1((d) => yScale(d[s.key as keyof FlavorDataPoint]))
        .curve(d3.curveMonotoneX);

      const lineGen = d3.line<FlavorDataPoint>()
        .x((d) => xScale(d.elevation))
        .y((d) => yScale(d[s.key as keyof FlavorDataPoint]))
        .curve(d3.curveMonotoneX);

      // Area fill
      g.append('path')
        .datum(FLAVOR_SPECTRUM_DATA)
        .attr('fill', `url(#grad-${s.key})`)
        .attr('d', areaGen)
        .attr('opacity', opacity * 0.7)
        .style('transition', 'opacity 0.3s ease');

      // Stroke path
      g.append('path')
        .datum(FLAVOR_SPECTRUM_DATA)
        .attr('fill', 'none')
        .attr('stroke', s.color)
        .attr('stroke-width', isHovered ? s.strokeWidth + 1.5 : s.strokeWidth)
        .attr('d', lineGen)
        .attr('opacity', opacity)
        .style('transition', 'all 0.3s ease');
    });

    // Tea Estate Elevation Markers
    const estateMarkers = [
      { elevation: 1850, label: 'Dhankuta', teaId: 'ruby-dablam' },
      { elevation: 2050, label: 'Panchthar', teaId: 'annapurna-gold' },
      { elevation: 2100, label: 'Taplejung', teaId: 'amber-oolong' },
      { elevation: 2200, label: 'Mustang', teaId: 'everest-green' },
      { elevation: 2400, label: 'Ilam Peak', teaId: 'silver-mist' },
    ];

    estateMarkers.forEach((m) => {
      const x = xScale(m.elevation);
      if (x < 0 || x > innerWidth) return;

      // Vertical dashed line
      g.append('line')
        .attr('x1', x).attr('x2', x)
        .attr('y1', 0).attr('y2', innerHeight)
        .attr('stroke', '#d4af37')
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '2,4')
        .attr('opacity', 0.4);

      // Interactive Click Circle on Marker
      const markerG = g.append('g')
        .attr('transform', `translate(${x}, ${innerHeight - 10})`)
        .attr('class', 'cursor-pointer')
        .on('click', () => {
          onAltitudeChange(m.elevation);
          if (onSelectTea && m.teaId) {
            const t = TEAS.find((item) => item.id === m.teaId);
            if (t) onSelectTea(t);
          }
        });

      markerG.append('circle')
        .attr('r', 4)
        .attr('fill', '#d4af37')
        .attr('stroke', '#ffffff')
        .attr('stroke-width', 1.5);

      markerG.append('text')
        .text(`${m.elevation}m`)
        .attr('y', -10)
        .attr('text-anchor', 'middle')
        .attr('font-size', '9px')
        .attr('font-weight', '700')
        .attr('fill', '#4a4a35');
    });

    // X Axis
    const xAxis = d3.axisBottom(xScale)
      .ticks(6)
      .tickFormat((d) => `${d}m`);

    g.append('g')
      .attr('transform', `translate(0, ${innerHeight})`)
      .call(xAxis)
      .attr('color', '#4a4a35')
      .selectAll('text')
      .attr('font-size', '10px')
      .attr('font-weight', '600');

    // Y Axis
    const yAxis = d3.axisLeft(yScale)
      .ticks(5)
      .tickFormat((d) => `${d}%`);

    g.append('g')
      .call(yAxis)
      .attr('color', '#4a4a35')
      .selectAll('text')
      .attr('font-size', '10px');

    // Scrubber Position Line (Current Altitude)
    const clampedAlt = Math.min(3200, Math.max(0, currentAltitude));
    const currentX = xScale(clampedAlt);

    const scrubberG = g.append('g')
      .attr('transform', `translate(${currentX}, 0)`);

    scrubberG.append('line')
      .attr('y1', -10)
      .attr('y2', innerHeight)
      .attr('stroke', '#d4af37')
      .attr('stroke-width', 2.5)
      .attr('stroke-dasharray', '4,2');

    scrubberG.append('circle')
      .attr('cy', 0)
      .attr('r', 6)
      .attr('fill', '#d4af37')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 2)
      .attr('class', 'shadow-md');

    // Interactive Drag / Pointer Scrubber Overlay
    const overlay = g.append('rect')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', 'transparent')
      .attr('class', 'cursor-crosshair');

    const handlePointerMove = (event: MouseEvent | TouchEvent) => {
      const [pointerX] = d3.pointer(event, overlay.node());
      const altValue = Math.round(xScale.invert(pointerX));
      const boundedAlt = Math.max(0, Math.min(8884, altValue));
      onAltitudeChange(boundedAlt);
    };

    overlay.on('mousemove touchmove', handlePointerMove);
    overlay.on('click', handlePointerMove);

  }, [dimensions, currentAltitude, hoveredFlavor, visibleSeries]);

  // Interpolated flavor breakdown at current altitude
  const getInterpolatedFlavor = (alt: number) => {
    const clamped = Math.min(3200, Math.max(0, alt));
    const nextIdx = FLAVOR_SPECTRUM_DATA.findIndex((d) => d.elevation >= clamped);
    if (nextIdx <= 0) return FLAVOR_SPECTRUM_DATA[0];
    const prev = FLAVOR_SPECTRUM_DATA[nextIdx - 1];
    const next = FLAVOR_SPECTRUM_DATA[nextIdx];
    const ratio = (clamped - prev.elevation) / (next.elevation - prev.elevation);

    return {
      maltBody: Math.round(prev.maltBody + ratio * (next.maltBody - prev.maltBody)),
      muscatelFruit: Math.round(prev.muscatelFruit + ratio * (next.muscatelFruit - prev.muscatelFruit)),
      floralHoney: Math.round(prev.floralHoney + ratio * (next.floralHoney - prev.floralHoney)),
      mineralPine: Math.round(prev.mineralPine + ratio * (next.mineralPine - prev.mineralPine)),
      orchidSubtlety: Math.round(prev.orchidSubtlety + ratio * (next.orchidSubtlety - prev.orchidSubtlety)),
    };
  };

  const currentProfile = getInterpolatedFlavor(currentAltitude);

  return (
    <div className="w-full bg-white/80 backdrop-blur-md rounded-2xl border border-white p-4 sm:p-6 shadow-sm">
      
      {/* Header & Toggle Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-black/5">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <h4 className="font-serif text-lg font-medium text-[#1a1a18]">
              D3 Interactive Altitude vs. Flavor Profile
            </h4>
          </div>
          <p className="text-[11px] text-[#4a4a35] mt-0.5 font-sans">
            Click or drag across the chart to scrub altitude ({currentAltitude.toLocaleString()}m) & analyze aromatic shift
          </p>
        </div>

        {/* Legend Toggles */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FLAVOR_SERIES.map((s) => {
            const active = visibleSeries[s.key];
            return (
              <button
                key={s.key}
                onClick={() =>
                  setVisibleSeries((prev) => ({ ...prev, [s.key]: !prev[s.key] }))
                }
                onMouseEnter={() => setHoveredFlavor(s.key)}
                onMouseLeave={() => setHoveredFlavor(null)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 border ${
                  active
                    ? 'bg-white shadow-xs text-[#1a1a18]'
                    : 'bg-black/5 text-[#1a1a18]/40 border-transparent'
                }`}
                style={{ borderColor: active ? s.color : 'transparent' }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Chart Container */}
      <div ref={containerRef} className="w-full relative touch-none">
        <svg
          ref={svgRef}
          width={dimensions.width}
          height={dimensions.height}
          className="overflow-visible w-full select-none"
        />
      </div>

      {/* Current Scrubber Flavor Breakdown Cards */}
      <div className="mt-4 pt-3 border-t border-black/5 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
        {[
          { label: 'Floral & Honey', value: currentProfile.floralHoney, color: '#138e3a' },
          { label: 'Orchid & Pear', value: currentProfile.orchidSubtlety, color: '#8b5cf6' },
          { label: 'Muscatel Fruit', value: currentProfile.muscatelFruit, color: '#d4af37' },
          { label: 'Alpine Pine', value: currentProfile.mineralPine, color: '#0284c7' },
          { label: 'Malt & Body', value: currentProfile.maltBody, color: '#b45309' },
        ].map((item) => (
          <div
            key={item.label}
            className="p-2 rounded-xl bg-white/70 border border-black/5 shadow-2xs"
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[9px] uppercase tracking-wider text-[#4a4a35] font-bold">
                {item.label}
              </span>
            </div>
            <div className="font-serif text-lg font-bold text-[#1a1a18]">
              {item.value}%
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
