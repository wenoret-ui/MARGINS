import { useState, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Polyline, Popup, Tooltip, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  clinics,
  settlements,
  getDistanceColor,
  getBarrierColor,
  totalWorkers,
  avgDistance,
  highBarrierWorkers,
  ALL_VOIVODESHIPS,
  type WorkerSettlement,
  type Clinic,
} from "../data/mapData";
import { Users, MapPin, Clock, AlertTriangle, ChevronRight, X, Info } from "lucide-react";

function clinicLabelIcon(clinic: { name: string; town: string; hasColposcopy: boolean }) {
  const services = ["Ginekologia", "Cytologia", clinic.hasColposcopy ? "Kolposkopia" : ""].filter(Boolean).join(" · ");
  return L.divIcon({
    className: "",
    html: `
      <div class="clinic-label-pin">
        <div class="clinic-label-box">
          <div class="clinic-label-name">${clinic.name}</div>
          <div class="clinic-label-town">${clinic.town}</div>
          <div class="clinic-label-services">${services}</div>
        </div>
        <div class="clinic-label-stem"></div>
      </div>`,
    iconAnchor: [80, 72],
    iconSize: [160, 72],
  });
}

function distanceLabelIcon(km: number, color: string) {
  return L.divIcon({
    className: "",
    html: `<div class="distance-badge" style="background:${color};border-color:${color}">${km} km</div>`,
    iconAnchor: [20, 10],
    iconSize: [40, 20],
  });
}

const TRANSPORT_LABELS: Record<string, string> = {
  car: "Samochód",
  bus: "Autobus",
  foot: "Pieszo",
  bike: "Rower",
};

const TRANSPORT_ICONS: Record<string, string> = {
  car: "🚗",
  bus: "🚌",
  foot: "🚶",
  bike: "🚲",
};

function StatCard({ icon, label, value, sub, color }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
        <div>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
          <p className="text-xl font-bold text-gray-800 mt-0.5">{value}</p>
          {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
        </div>
      </div>
    </div>
  );
}

function LegendRow({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-gray-600">
      <span className="legend-dot" style={{ backgroundColor: color }} />
      {label}
    </div>
  );
}

function FitBoundsButton() {
  const map = useMap();
  const handleFit = () => {
    map.setView([51.1, 22.6], 6);
  };
  useEffect(() => {
    map.setView([51.1, 22.6], 6);
  }, [map]);
  return null;
}

export default function MapPage() {
  const [selectedSettlement, setSelectedSettlement] = useState<WorkerSettlement | null>(null);
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [filterBarrier, setFilterBarrier] = useState<"all" | "low" | "medium" | "high">("all");
  const [filterVoivodeship, setFilterVoivodeship] = useState<string>("all");
  const [showInfo, setShowInfo] = useState(false);

  const voivodeships = ALL_VOIVODESHIPS;

  const filteredSettlements = settlements.filter((s) => {
    const clinic = clinics.find((c) => c.id === s.clinicId)!;
    if (filterBarrier !== "all" && s.accessBarrier !== filterBarrier) return false;
    if (filterVoivodeship !== "all" && clinic.voivodeship !== filterVoivodeship) return false;
    return true;
  });

  const filteredClinics = filterVoivodeship === "all"
    ? clinics
    : clinics.filter((c) => c.voivodeship === filterVoivodeship);

  const activeClinicIds = new Set(filteredSettlements.map((s) => s.clinicId));

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 flex-shrink-0 flex flex-col bg-[hsl(220,25%,20%)] text-white overflow-hidden z-10 shadow-xl">
        {/* Header */}
        <div className="px-5 py-5 border-b border-[hsl(220,25%,28%)]">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-sm font-semibold text-[hsl(199,80%,65%)] uppercase tracking-widest">
                Polska Wiejska
              </h1>
              <h2 className="text-lg font-bold text-white leading-tight mt-1">
                Dojazd pracowników sezonowych do badań cytologicznych
              </h2>
              <p className="text-xs text-[hsl(210,15%,65%)] mt-2 leading-relaxed">
                Odległości od osiedli sezonowych do przychodni ginekologicznych w 4 województwach
              </p>
            </div>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="text-[hsl(210,15%,65%)] hover:text-white transition-colors mt-1 flex-shrink-0"
              data-testid="button-info"
            >
              <Info size={16} />
            </button>
          </div>
          {showInfo && (
            <div className="mt-3 p-3 bg-[hsl(220,25%,14%)] rounded-lg text-xs text-[hsl(210,15%,72%)] leading-relaxed">
              Dane reprezentatywne dla województw: Podkarpackie, Lubelskie, Podlaskie i Małopolskie.
              Pracownicy sezonowi zatrudnieni głównie przy zbiorach warzyw, owoców i zbóż.
              Badanie cytologiczne (Pap smear) jest bezpłatne w ramach NFZ dla kobiet 25–59 lat.
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="px-4 py-4 grid grid-cols-2 gap-2.5">
          <StatCard
            icon={<Users size={15} className="text-blue-600" />}
            label="Pracownicy"
            value={totalWorkers.toLocaleString("pl-PL")}
            sub="w badanych osiedlach"
            color="bg-blue-50"
          />
          <StatCard
            icon={<MapPin size={15} className="text-teal-600" />}
            label="Śr. dystans"
            value={`${avgDistance} km`}
            sub="do najbliższej kliniki"
            color="bg-teal-50"
          />
          <StatCard
            icon={<AlertTriangle size={15} className="text-red-600" />}
            label="Bariera wysoka"
            value={`${Math.round((highBarrierWorkers / totalWorkers) * 100)}%`}
            sub={`${highBarrierWorkers.toLocaleString("pl-PL")} osób`}
            color="bg-red-50"
          />
          <StatCard
            icon={<Clock size={15} className="text-orange-600" />}
            label="Czas >60 min"
            value={`${settlements.filter((s) => s.travelTimeMin > 60).length}`}
            sub={`z ${settlements.length} osiedli`}
            color="bg-orange-50"
          />
        </div>

        {/* Filters */}
        <div className="px-4 pb-3 space-y-3">
          <div>
            <label className="text-xs font-semibold text-[hsl(210,15%,60%)] uppercase tracking-wide block mb-1.5">
              Województwo
            </label>
            <select
              className="w-full text-xs bg-[hsl(220,25%,14%)] border border-[hsl(220,25%,30%)] text-white rounded-lg px-3 py-2 focus:outline-none focus:border-[hsl(199,80%,50%)]"
              value={filterVoivodeship}
              onChange={(e) => setFilterVoivodeship(e.target.value)}
              data-testid="select-voivodeship"
            >
              <option value="all">Wszystkie województwa</option>
              {voivodeships.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[hsl(210,15%,60%)] uppercase tracking-wide block mb-1.5">
              Bariera dostępności
            </label>
            <div className="flex gap-1.5">
              {(["all", "low", "medium", "high"] as const).map((b) => {
                const labels = { all: "Wszystkie", low: "Niska", medium: "Średnia", high: "Wysoka" };
                const colors = { all: "bg-gray-500", low: "bg-green-500", medium: "bg-amber-500", high: "bg-red-500" };
                return (
                  <button
                    key={b}
                    onClick={() => setFilterBarrier(b)}
                    className={`flex-1 text-xs py-1.5 px-1 rounded-lg font-medium transition-all ${
                      filterBarrier === b
                        ? `${colors[b]} text-white`
                        : "bg-[hsl(220,25%,14%)] text-[hsl(210,15%,65%)] hover:bg-[hsl(220,25%,26%)]"
                    }`}
                    data-testid={`button-filter-${b}`}
                  >
                    {labels[b]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="px-4 pb-3">
          <div className="bg-[hsl(220,25%,14%)] rounded-xl p-3 space-y-3">
            <div>
              <p className="text-xs font-semibold text-[hsl(210,15%,60%)] uppercase tracking-wide mb-2">
                Dystans dojazdu
              </p>
              <div className="space-y-1.5">
                <LegendRow color="#22c55e" label="0–20 km" />
                <LegendRow color="#f59e0b" label="21–40 km" />
                <LegendRow color="#f97316" label="41–60 km" />
                <LegendRow color="#ef4444" label="Ponad 60 km" />
              </div>
            </div>
            <div className="border-t border-[hsl(220,25%,28%)] pt-3">
              <p className="text-xs font-semibold text-[hsl(210,15%,60%)] uppercase tracking-wide mb-2">
                Symbole na mapie
              </p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-4 h-4 rounded-full bg-[hsl(199,80%,45%)] border-2 border-white flex-shrink-0" />
                  Klinika / Przychodnia
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-3 h-3 rounded-full bg-amber-400 border border-white flex-shrink-0" />
                  Osiedle pracownicze
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-red-400 flex-shrink-0" />
                  Trasa dojazdu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Settlement list */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <p className="text-xs font-semibold text-[hsl(210,15%,60%)] uppercase tracking-wide mb-2">
            Osiedla ({filteredSettlements.length})
          </p>
          <div className="space-y-1.5">
            {filteredSettlements
              .sort((a, b) => b.distanceKm - a.distanceKm)
              .map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSettlement(s === selectedSettlement ? null : s)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-all flex items-center justify-between group ${
                    selectedSettlement?.id === s.id
                      ? "bg-[hsl(199,80%,42%)] text-white"
                      : "bg-[hsl(220,25%,14%)] hover:bg-[hsl(220,25%,26%)] text-[hsl(210,15%,80%)]"
                  }`}
                  data-testid={`button-settlement-${s.id}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: getBarrierColor(s.accessBarrier) }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate">{s.name}</p>
                      <p className="text-[10px] opacity-70">{s.workerCount} os. · {s.distanceKm} km</p>
                    </div>
                  </div>
                  <ChevronRight size={12} className="flex-shrink-0 opacity-40 group-hover:opacity-70" />
                </button>
              ))}
          </div>
        </div>
      </aside>

      {/* Map area */}
      <div className="flex-1 relative">
        <MapContainer
          center={[51.1, 22.6]}
          zoom={6}
          className="w-full h-full"
          zoomControl={true}
        >
          <FitBoundsButton />
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com">CARTO</a> &copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          />

          {/* Commute lines */}
          {filteredSettlements.map((s) => {
            const clinic = clinics.find((c) => c.id === s.clinicId)!;
            const isSelected = selectedSettlement?.id === s.id;
            return (
              <Polyline
                key={`line-${s.id}`}
                positions={[
                  [s.lat, s.lng],
                  [clinic.lat, clinic.lng],
                ]}
                pathOptions={{
                  color: getDistanceColor(s.distanceKm),
                  weight: isSelected ? 3 : 1.5,
                  opacity: isSelected ? 0.95 : 0.45,
                  dashArray: s.transportMode === "bus" ? "6,4" : undefined,
                }}
                eventHandlers={{ click: () => setSelectedSettlement(s) }}
              />
            );
          })}

          {/* Clinic name labels */}
          {filteredClinics.filter((c) => activeClinicIds.has(c.id)).map((clinic) => (
            <Marker
              key={`label-${clinic.id}`}
              position={[clinic.lat, clinic.lng]}
              icon={clinicLabelIcon(clinic)}
              zIndexOffset={200}
              eventHandlers={{ click: () => setSelectedClinic(clinic === selectedClinic ? null : clinic) }}
            />
          ))}

          {/* Distance badges at line midpoints */}
          {filteredSettlements.map((s) => {
            const clinic = clinics.find((c) => c.id === s.clinicId)!;
            const midLat = (s.lat + clinic.lat) / 2;
            const midLng = (s.lng + clinic.lng) / 2;
            const color = getDistanceColor(s.distanceKm);
            return (
              <Marker
                key={`dist-${s.id}`}
                position={[midLat, midLng]}
                icon={distanceLabelIcon(s.distanceKm, color)}
                zIndexOffset={100}
                eventHandlers={{ click: () => setSelectedSettlement(s === selectedSettlement ? null : s) }}
              />
            );
          })}

          {/* Clinics */}
          {filteredClinics.filter((c) => activeClinicIds.has(c.id)).map((clinic) => (
            <CircleMarker
              key={clinic.id}
              center={[clinic.lat, clinic.lng]}
              radius={selectedClinic?.id === clinic.id ? 14 : 11}
              pathOptions={{
                fillColor: "hsl(199,80%,42%)",
                fillOpacity: 0.92,
                color: "white",
                weight: 2.5,
              }}
              eventHandlers={{
                click: () => setSelectedClinic(clinic === selectedClinic ? null : clinic),
              }}
            >
              <Tooltip direction="top" offset={[0, -12]} opacity={1}>
                <div className="text-xs font-semibold">{clinic.name}</div>
                <div className="text-[10px] text-gray-500">{clinic.town}</div>
              </Tooltip>
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-sm text-gray-800">{clinic.name}</p>
                      <p className="text-xs text-gray-500">{clinic.town}, {clinic.voivodeship}</p>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Badania rocznie:</span>
                      <span className="font-semibold text-gray-800">{clinic.screeningsPerYear.toLocaleString("pl-PL")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Kolposkopia:</span>
                      <span className={`font-semibold ${clinic.hasColposcopy ? "text-green-600" : "text-red-500"}`}>
                        {clinic.hasColposcopy ? "Tak" : "Nie"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Czynna w sob.:</span>
                      <span className={`font-semibold ${clinic.openWeekends ? "text-green-600" : "text-red-500"}`}>
                        {clinic.openWeekends ? "Tak" : "Nie"}
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {/* Settlements */}
          {filteredSettlements.map((s) => {
            const isSelected = selectedSettlement?.id === s.id;
            return (
              <CircleMarker
                key={s.id}
                center={[s.lat, s.lng]}
                radius={isSelected ? 9 : Math.max(5, Math.min(10, s.workerCount / 50))}
                pathOptions={{
                  fillColor: getDistanceColor(s.distanceKm),
                  fillOpacity: 0.85,
                  color: isSelected ? "white" : "rgba(255,255,255,0.7)",
                  weight: isSelected ? 2.5 : 1.5,
                }}
                eventHandlers={{
                  click: () => setSelectedSettlement(s === selectedSettlement ? null : s),
                }}
              >
                <Tooltip direction="top" offset={[0, -8]} opacity={1}>
                  <div className="text-xs font-semibold">{s.name}</div>
                  <div className="text-[10px] text-gray-500">{s.workerCount} pracowników · {s.distanceKm} km</div>
                </Tooltip>
                <Popup>
                  <div className="p-1 min-w-[220px]">
                    <p className="font-bold text-sm text-gray-800 mb-1">{s.name}</p>
                    <p className="text-xs text-gray-500 mb-3">{s.region} · {s.primaryCrop}</p>
                    <div className="space-y-1.5 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>Pracownicy sezonowi:</span>
                        <span className="font-semibold text-gray-800">{s.workerCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Odległość do kliniki:</span>
                        <span className="font-semibold" style={{ color: getDistanceColor(s.distanceKm) }}>
                          {s.distanceKm} km
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Czas podróży:</span>
                        <span className="font-semibold text-gray-800">{s.travelTimeMin} min</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transport:</span>
                        <span className="font-semibold text-gray-800">
                          {TRANSPORT_ICONS[s.transportMode]} {TRANSPORT_LABELS[s.transportMode]}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bariera dostępności:</span>
                        <span className="font-semibold" style={{ color: getBarrierColor(s.accessBarrier) }}>
                          {s.accessBarrier === "low" ? "Niska" : s.accessBarrier === "medium" ? "Średnia" : "Wysoka"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Selected settlement detail card */}
        {selectedSettlement && (() => {
          const clinic = clinics.find((c) => c.id === selectedSettlement.clinicId)!;
          return (
            <div className="absolute bottom-6 right-6 z-[1000] bg-white rounded-2xl shadow-xl border border-gray-100 w-72 overflow-hidden">
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: getDistanceColor(selectedSettlement.distanceKm) }}
              />
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{selectedSettlement.name}</p>
                    <p className="text-xs text-gray-500">{selectedSettlement.region} · {selectedSettlement.primaryCrop}</p>
                  </div>
                  <button
                    onClick={() => setSelectedSettlement(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    data-testid="button-close-detail"
                  >
                    <X size={15} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-lg font-bold" style={{ color: getDistanceColor(selectedSettlement.distanceKm) }}>
                      {selectedSettlement.distanceKm} km
                    </p>
                    <p className="text-[10px] text-gray-500 font-medium">Odległość</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-lg font-bold text-gray-700">{selectedSettlement.travelTimeMin} min</p>
                    <p className="text-[10px] text-gray-500 font-medium">Czas podróży</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-lg font-bold text-gray-700">{selectedSettlement.workerCount}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Pracownicy</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <p className="text-base font-bold text-gray-700">
                      {TRANSPORT_ICONS[selectedSettlement.transportMode]} {TRANSPORT_LABELS[selectedSettlement.transportMode]}
                    </p>
                    <p className="text-[10px] text-gray-500 font-medium">Transport</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-gray-500">Bariera dostępu:</span>
                  <span
                    className="font-semibold"
                    style={{ color: getBarrierColor(selectedSettlement.accessBarrier) }}
                  >
                    {selectedSettlement.accessBarrier === "low" ? "Niska" : selectedSettlement.accessBarrier === "medium" ? "Średnia" : "Wysoka"}
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide mb-1">Najbliższa klinika</p>
                  <p className="text-xs font-semibold text-gray-700">{clinic.name}</p>
                  <p className="text-[10px] text-gray-500">{clinic.town}</p>
                  {!clinic.openWeekends && (
                    <p className="text-[10px] text-amber-600 font-medium mt-1">
                      ⚠️ Nieczynna w weekendy — utrudniony dostęp dla pracowników sezonowych
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Title overlay */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-sm border border-gray-100 text-xs text-gray-500 font-medium">
            Kliknij na marker lub linię aby zobaczyć szczegóły
          </div>
        </div>
      </div>
    </div>
  );
}
