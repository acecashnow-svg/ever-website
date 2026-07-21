"use client";

import {
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { useEffect, useState } from "react";

type LocationType =
  | "city"
  | "oil-field"
  | "port"
  | "refinery"
  | "corridor";

type IraqLocation = {
  id: string;
  name: string;
  type: LocationType;
  position: [number, number];
  region: string;
  description: string;
  support: string[];
};

const iraqBounds: [[number, number], [number, number]] = [
  [29.0, 38.7],
  [37.6, 48.8],
];

const locations: IraqLocation[] = [
  {
    id: "mosul",
    name: "Mosul",
    type: "city",
    position: [36.34, 43.13],
    region: "Nineveh",
    description:
      "Northern operating hub for reconstruction, workforce mobilization, logistics, accommodation, and supplier coordination.",
    support: [
      "Local workforce",
      "Construction support",
      "Accommodation",
      "Transport",
      "Local suppliers",
    ],
  },
  {
    id: "erbil",
    name: "Erbil",
    type: "city",
    position: [36.19, 44.01],
    region: "Kurdistan Region",
    description:
      "Commercial and logistical center supporting northern Iraq operations and regional project coordination.",
    support: [
      "Project coordination",
      "Vendor sourcing",
      "Accommodation",
      "Transport",
      "Administrative support",
    ],
  },
  {
    id: "kirkuk",
    name: "Kirkuk",
    type: "refinery",
    position: [35.47, 44.39],
    region: "Kirkuk",
    description:
      "Major northern energy region requiring technical workforce, equipment, maintenance, logistics, and supplier support.",
    support: [
      "Technical workforce",
      "Heavy equipment",
      "Maintenance support",
      "Transportation",
      "Industrial suppliers",
    ],
  },
  {
    id: "baiji",
    name: "Baiji",
    type: "refinery",
    position: [34.93, 43.49],
    region: "Salah al-Din",
    description:
      "Strategic industrial and refining location requiring maintenance resources, logistics, equipment, and skilled labor.",
    support: [
      "Industrial maintenance",
      "Skilled labor",
      "Heavy equipment",
      "Warehousing",
      "Site logistics",
    ],
  },
  {
    id: "haditha",
    name: "Haditha",
    type: "corridor",
    position: [34.14, 42.38],
    region: "Anbar",
    description:
      "Western Iraq route-support location for pipeline, infrastructure, temporary facilities, transport, and workforce mobilization.",
    support: [
      "Route logistics",
      "Temporary facilities",
      "Transport",
      "Security coordination",
      "Workforce support",
    ],
  },
  {
    id: "baghdad",
    name: "Baghdad",
    type: "city",
    position: [33.31, 44.36],
    region: "Baghdad",
    description:
      "National administrative and commercial center for government interfaces, project establishment, procurement, and coordination.",
    support: [
      "Government coordination",
      "Administrative support",
      "Procurement",
      "Project management",
      "Stakeholder engagement",
    ],
  },
  {
    id: "east-baghdad",
    name: "East Baghdad",
    type: "oil-field",
    position: [33.35, 44.58],
    region: "Baghdad",
    description:
      "Oil-field operating area requiring workforce, equipment, transport, local purchasing, and field-support services.",
    support: [
      "Field workforce",
      "Equipment",
      "Transportation",
      "Local procurement",
      "Site services",
    ],
  },
  {
    id: "halfaya",
    name: "Halfaya",
    type: "oil-field",
    position: [31.7, 47.23],
    region: "Maysan",
    description:
      "Southeastern oil-field area supported through workforce, equipment, transportation, accommodation, and local suppliers.",
    support: [
      "Oil-field workforce",
      "Equipment rentals",
      "Transportation",
      "Accommodation",
      "Vendor coordination",
    ],
  },
  {
    id: "majnoun",
    name: "Majnoon",
    type: "oil-field",
    position: [31.02, 47.47],
    region: "Basra",
    description:
      "Major southern oil-field operating area near Basra requiring logistics, workforce, equipment, camps, and supplier support.",
    support: [
      "Local workforce",
      "Heavy equipment",
      "Camp support",
      "Logistics",
      "Industrial suppliers",
    ],
  },
  {
    id: "west-qurna",
    name: "West Qurna",
    type: "oil-field",
    position: [30.89, 47.27],
    region: "Basra",
    description:
      "Critical southern oil-field area requiring workforce, heavy equipment, logistics, accommodation, and vendor support.",
    support: [
      "Local workforce",
      "Heavy equipment",
      "Logistics",
      "Accommodation",
      "Local suppliers",
    ],
  },
  {
    id: "rumaila",
    name: "Rumaila",
    type: "oil-field",
    position: [30.44, 47.36],
    region: "Basra",
    description:
      "Major southern operating area supported through workforce mobilization, transport, rentals, logistics, and field services.",
    support: [
      "Workforce mobilization",
      "Transport",
      "Equipment rentals",
      "Field logistics",
      "Site services",
    ],
  },
  {
    id: "zubair-field",
    name: "Zubair Oil Field",
    type: "oil-field",
    position: [30.38, 47.7],
    region: "Basra",
    description:
      "Southern oil-field location requiring technical personnel, materials, equipment, transport, and operational support.",
    support: [
      "Technical personnel",
      "Materials supply",
      "Equipment",
      "Transport",
      "Operational support",
    ],
  },
  {
    id: "basra",
    name: "Basra",
    type: "city",
    position: [30.51, 47.78],
    region: "Basra",
    description:
      "Primary southern operations gateway for mobilization, logistics, customs support, accommodation, suppliers, and oil-field access.",
    support: [
      "Operations coordination",
      "Customs support",
      "Warehousing",
      "Accommodation",
      "Supplier sourcing",
    ],
  },
  {
    id: "khor-al-zubair",
    name: "Khor Al Zubair",
    type: "port",
    position: [30.19, 47.88],
    region: "Basra",
    description:
      "Port and industrial logistics location supporting imported materials, warehousing, staging, transport, and site delivery.",
    support: [
      "Port coordination",
      "Warehousing",
      "Material staging",
      "Customs support",
      "Last-mile delivery",
    ],
  },
  {
    id: "umm-qasr",
    name: "Umm Qasr",
    type: "port",
    position: [30.04, 47.93],
    region: "Basra",
    description:
      "Major maritime gateway supporting customs coordination, freight movement, staging, transport, and project delivery.",
    support: [
      "Freight coordination",
      "Customs support",
      "Transport",
      "Material handling",
      "Project delivery",
    ],
  },
  {
    id: "faw",
    name: "Al-Faw",
    type: "port",
    position: [29.97, 48.47],
    region: "Basra",
    description:
      "Strategic southern port and infrastructure region supporting marine logistics, construction, transport, and project mobilization.",
    support: [
      "Marine logistics",
      "Construction support",
      "Heavy transport",
      "Workforce",
      "Material delivery",
    ],
  },
];

const markerColors: Record<LocationType, string> = {
  city: "#22d3ee",
  "oil-field": "#f59e0b",
  port: "#60a5fa",
  refinery: "#34d399",
  corridor: "#a78bfa",
};

/*
  These lines show operating corridors, not surveyed engineering alignments.
  They are intentionally labeled as conceptual.
*/

const northernCorridor: [number, number][] = [
  [35.47, 44.39],
  [36.34, 43.13],
  [36.7, 42.25],
  [37.05, 41.25],
];

const westernCorridor: [number, number][] = [
  [30.51, 47.78],
  [31.45, 46.25],
  [33.31, 44.36],
  [34.14, 42.38],
  [34.45, 41.25],
];

const southernLogisticsCorridor: [number, number][] = [
  [29.97, 48.47],
  [30.04, 47.93],
  [30.19, 47.88],
  [30.51, 47.78],
  [30.89, 47.27],
  [31.02, 47.47],
];

const nationwideSupport = [
  {
    title: "Local Iraqi workforce",
    text: "Recruitment, onboarding, and mobilization of qualified local Iraqi personnel for project and field operations.",
  },
  {
    title: "Local suppliers",
    text: "Identification and coordination of Iraqi vendors for civil, mechanical, electrical, fabrication, rentals, and consumables.",
  },
  {
    title: "Heavy equipment",
    text: "Coordination of cranes, excavators, loaders, trucks, lifting equipment, transport assets, and specialized machinery.",
  },
  {
    title: "Logistics",
    text: "Port-to-site transportation, heavy haul, warehousing, customs coordination, material tracking, and last-mile delivery.",
  },
  {
    title: "Security and access",
    text: "Journey management, access coordination, incident escalation, and licensed security-provider sourcing.",
  },
  {
    title: "Accommodation and camps",
    text: "Hotels, camps, catering, transportation, temporary offices, utilities, and workforce accommodation.",
  },
];

function FitIraqBounds() {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(iraqBounds, {
      padding: [20, 20],
    });
  }, [map]);

  return null;
}

export default function IraqMapClient() {
  const [selectedLocation, setSelectedLocation] =
    useState<IraqLocation | null>(locations.find((item) => item.id === "basra") ?? null);

  return (
    <section
      id="iraq-operations"
      className="border-y border-white/10 bg-[#050c13] text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-400">
              NEW IRAQ MAP TEST 2026
            </p>

            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
              Geographic coverage across Iraq&apos;s major energy and
              infrastructure regions.
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-slate-400 lg:justify-self-end">
            Select a location to review the workforce, logistics, procurement,
            equipment, accommodation, and field-support resources EVER can
            coordinate.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden border border-white/10 bg-[#08131d] xl:grid-cols-[1.35fr_0.65fr]">
          <div className="relative min-h-[720px] border-b border-white/10 xl:border-b-0 xl:border-r">
            <MapContainer
              center={[33.2, 44.4]}
              zoom={6}
              minZoom={5}
              maxZoom={11}
              maxBounds={[
                [27.5, 36.5],
                [39.0, 51.0],
              ]}
              maxBoundsViscosity={0.8}
              scrollWheelZoom
              className="h-[720px] w-full"
            >
              <FitIraqBounds />

              <TileLayer
                attribution='&copy; OpenStreetMap contributors &copy; CARTO'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />

              <Polyline
                positions={northernCorridor}
                pathOptions={{
                  color: "#22d3ee",
                  weight: 4,
                  opacity: 0.85,
                  dashArray: "10 12",
                }}
              >
                <Tooltip sticky>
                  Northern export and logistics corridor — conceptual
                </Tooltip>
              </Polyline>

              <Polyline
                positions={westernCorridor}
                pathOptions={{
                  color: "#a78bfa",
                  weight: 4,
                  opacity: 0.85,
                  dashArray: "10 12",
                }}
              >
                <Tooltip sticky>
                  Basra–Baghdad–Haditha operating corridor — conceptual
                </Tooltip>
              </Polyline>

              <Polyline
                positions={southernLogisticsCorridor}
                pathOptions={{
                  color: "#f59e0b",
                  weight: 4,
                  opacity: 0.9,
                }}
              >
                <Tooltip sticky>
                  Southern oil-field and port logistics corridor
                </Tooltip>
              </Polyline>

              {locations.map((location) => (
                <CircleMarker
                  key={location.id}
                  center={location.position}
                  radius={selectedLocation?.id === location.id ? 12 : 9}
                  eventHandlers={{
                    click: () => setSelectedLocation(location),
                  }}
                  pathOptions={{
                    color:
                      selectedLocation?.id === location.id
                        ? "#ffffff"
                        : markerColors[location.type],
                    weight: selectedLocation?.id === location.id ? 3 : 2,
                    fillColor: markerColors[location.type],
                    fillOpacity: 0.95,
                  }}
                >
                  <Tooltip direction="top" offset={[0, -10]}>
                    {location.name}
                  </Tooltip>

                  <Popup minWidth={280}>
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                        {location.type.replace("-", " ")} · {location.region}
                      </p>

                      <h3 className="text-xl font-bold text-slate-950">
                        {location.name}
                      </h3>

                      <p className="leading-6 text-slate-700">
                        {location.description}
                      </p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>

            <div className="pointer-events-none absolute bottom-5 left-5 z-[500] max-w-xs border border-white/10 bg-[#050c13]/95 p-5 shadow-2xl backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
                Map legend
              </p>

              <div className="mt-4 grid gap-3 text-sm text-slate-300">
                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  Cities and operating hubs
                </p>

                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
                  Oil-field locations
                </p>

                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-blue-400" />
                  Ports and marine gateways
                </p>

                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Refineries and energy hubs
                </p>

                <p>
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-violet-400" />
                  Corridor-support locations
                </p>
              </div>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Base geography is provided by OpenStreetMap. Corridor lines are
                conceptual and are not engineering or navigation alignments.
              </p>
            </div>
          </div>

          <aside className="bg-[#071019] p-6 sm:p-8">
            {selectedLocation ? (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                  {selectedLocation.type.replace("-", " ")} ·{" "}
                  {selectedLocation.region}
                </p>

                <h3 className="mt-4 text-3xl font-semibold text-white">
                  {selectedLocation.name}
                </h3>

                <p className="mt-5 leading-7 text-slate-400">
                  {selectedLocation.description}
                </p>

                <div className="mt-8 border-t border-white/10 pt-7">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                    Available project support
                  </p>

                  <div className="mt-5 space-y-4">
                    {selectedLocation.support.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 border-l border-cyan-400/70 pl-4"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <p className="font-medium text-slate-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-9 inline-flex w-full items-center justify-center bg-cyan-400 px-6 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Request Support in {selectedLocation.name}
                </a>
              </>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">
                  EVER nationwide support
                </p>

                <h3 className="mt-4 text-3xl font-semibold">
                  Select a location on the map.
                </h3>
              </>
            )}

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
                Nationwide capabilities
              </p>

              <div className="mt-6 space-y-6">
                {nationwideSupport.map((item) => (
                  <div
                    key={item.title}
                    className="border-l border-white/15 pl-4"
                  >
                    <h4 className="font-semibold text-white">{item.title}</h4>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="grid border-x border-b border-white/10 bg-[#071019] sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["18", "Governorates covered"],
            ["15+", "Strategic locations"],
            ["5+", "Energy regions"],
            ["3", "Major port gateways"],
            ["24/7", "Project responsiveness"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-white/10 px-6 py-7 sm:border-r lg:border-b-0"
            >
              <p className="text-2xl font-semibold text-cyan-400">{value}</p>
              <p className="mt-2 text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
