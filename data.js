// Trip data for Route Guide
// All coordinates are [lat, lng] for Leaflet
// Drive times: "bus estimate" = Google Maps time x 1.3 (55 mph max, frequent stops)
// Diesel prices: sourced from GasBuddy/Love's/TA-Petro on Mar 29, 2026
// Sunrise times: from timeanddate.com for April 2026

const TRIP_DATA = {
  title: "Falcon County Park → Lake Whitney → Covington, GA",
  startDate: "2026-04-03",
  dieselPriceDate: "March 29, 2026",
  busMpg: 6, // approximate miles per gallon for fuel cost estimates
  tankSize: 50, // gallons

  legs: [
    {
      id: "leg1",
      name: "Falcon County Park → Lake Whitney, TX",
      startDate: "2026-04-03",
      endDate: "2026-04-07",
      status: "planned",
      color: "#2d6a4f",
      totalMiles: 275,
      days: [
        {
          date: "2026-04-03",
          label: "Day 1 — Friday, April 3",
          sunrise: "7:26 AM",
          weather: {
            high: 85,
            low: 61,
            conditions: "Hot and dry",
            rainChance: "13%",
            wind: "10 mph E",
            notes: "South TX — warmest leg. Stay hydrated, watch engine temp."
          },
          stops: [
            {
              type: "start",
              name: "Falcon County Park",
              location: "Starr County, TX",
              coords: [26.55, -99.12],
              notes: "Departure point"
            },
            {
              type: "caution",
              name: "Laredo",
              notes: "NO STOP — safety concern. Stay on US-83 N through to I-35 N.",
              coords: [27.51, -99.49]
            },
            {
              type: "overnight",
              name: "Flying J Travel Center #488",
              location: "921 N Interstate 35, Cotulla, TX 78014",
              coords: [28.44, -99.24],
              exitInfo: "I-35 Exit 69",
              miles: 120,
              driveTime: "~3 hrs 15 min",
              driveTimeNote: "Google says 2.5 hrs — bus estimate x1.3",
              dieselPrice: "$5.49/gal",
              amenities: ["81 parking spots", "7 diesel lanes", "Showers", "24/7"],
              starlink: "Open lot, good sky",
              mapsUrl: "https://www.google.com/maps/dir/Falcon+County+Park,+TX/Flying+J+Travel+Center,+921+N+Interstate+35,+Cotulla,+TX+78014"
            }
          ]
        },
        {
          date: "2026-04-04",
          label: "Day 2 — Saturday, April 4",
          sunrise: "7:25 AM",
          weather: {
            high: 84,
            low: 60,
            conditions: "Hot and dry",
            rainChance: "13%",
            wind: "10 mph E",
            notes: "Short drive day. Good for bus maintenance check."
          },
          stops: [
            {
              type: "start",
              name: "Flying J, Cotulla",
              coords: [28.44, -99.24]
            },
            {
              type: "overnight",
              name: "TA/Petro Travel Center",
              location: "110 S I-35 Frontage Rd, Pearsall, TX 78061",
              coords: [28.89, -99.10],
              exitInfo: "I-35 Exit 101",
              miles: 35,
              driveTime: "~50 min",
              driveTimeNote: "Google says 40 min — bus estimate x1.3",
              dieselPrice: "$5.25/gal",
              amenities: ["175 truck parking spots", "24/7 diesel", "Showers", "Laundry"],
              starlink: "Open lot",
              notes: "Intentionally short day — positions 60 mi south of San Antonio for early push tomorrow",
              mapsUrl: "https://www.google.com/maps/dir/Flying+J+Travel+Center,+Cotulla,+TX/TA+Petro+Travel+Center,+Pearsall,+TX"
            }
          ]
        },
        {
          date: "2026-04-05",
          label: "Day 3 — Sunday, April 5",
          sunrise: "7:18 AM",
          weather: {
            high: 80,
            low: 59,
            conditions: "Warm, partly cloudy",
            rainChance: "25%",
            wind: "8 mph SE",
            notes: "San Antonio area — slightly cooler than south TX. Possible spring showers."
          },
          stops: [
            {
              type: "start",
              name: "TA/Petro, Pearsall",
              coords: [28.89, -99.10]
            },
            {
              type: "fuel",
              name: "Love's Travel Stop #242",
              location: "11361 S I-35, San Antonio, TX 78073",
              coords: [29.28, -98.52],
              exitInfo: "I-35 Exit 144",
              miles: 60,
              driveTime: "~1 hr 25 min",
              driveTimeNote: "Google says 1.1 hrs — bus estimate x1.3",
              dieselPrice: "$5.09/gal",
              notes: "Fuel if needed. Best price on the route so far.",
              mapsUrl: "https://www.google.com/maps/dir/TA+Petro+Travel+Center,+Pearsall,+TX/Love's+Travel+Stop,+11361+S+I-35,+San+Antonio,+TX"
            },
            {
              type: "shower",
              name: "Planet Fitness",
              location: "1671 IH-35 S, Ste 401, New Braunfels, TX 78130",
              coords: [29.67, -98.12],
              miles: 35,
              driveTime: "~50 min",
              driveTimeNote: "Google says 40 min — bus estimate x1.3",
              notes: "24/7",
              mapsUrl: "https://www.google.com/maps/dir/Love's+Travel+Stop,+San+Antonio,+TX/Planet+Fitness,+1671+IH-35+S,+New+Braunfels,+TX"
            },
            {
              type: "overnight",
              name: "Cracker Barrel",
              location: "4321 S Interstate 35, San Marcos, TX 78666",
              coords: [29.83, -97.94],
              miles: 20,
              driveTime: "~30 min",
              driveTimeNote: "Google says 25 min — bus estimate x1.3",
              phone: "5123534122",
              phoneDisplay: "(512) 353-4122",
              amenities: ["Call ahead to confirm overnight OK"],
              starlink: "Open lot, park toward back",
              notes: "SA bypass option: I-410 West at Exit 155, rejoin I-35 N at Exit 170 (adds ~15 min, avoids downtown). Sunday morning = lightest SA traffic.",
              mapsUrl: "https://www.google.com/maps/dir/Planet+Fitness,+New+Braunfels,+TX/Cracker+Barrel,+4321+S+Interstate+35,+San+Marcos,+TX"
            }
          ]
        },
        {
          date: "2026-04-06",
          label: "Day 4 — Monday, April 6",
          sunrise: "7:10 AM",
          weather: {
            high: 76,
            low: 55,
            conditions: "Mild, breezy",
            rainChance: "22%",
            wind: "11 mph S",
            notes: "Central TX — noticeably cooler. Great driving weather."
          },
          stops: [
            {
              type: "start",
              name: "Cracker Barrel, San Marcos",
              coords: [29.83, -97.94]
            },
            {
              type: "fuel",
              name: "Love's Travel Stop #719",
              location: "1610 Cotton Gin Rd, Troy, TX 76579",
              coords: [31.21, -97.18],
              exitInfo: "I-35 Exit 308",
              miles: 75,
              driveTime: "~1 hr 45 min",
              driveTimeNote: "Google says 1 hr 20 min — bus estimate x1.3",
              dieselPrice: "$5.15/gal",
              mapsUrl: "https://www.google.com/maps/dir/Cracker+Barrel,+San+Marcos,+TX/Love's+Travel+Stop,+Troy,+TX"
            },
            {
              type: "shower",
              name: "Planet Fitness",
              location: "300 N Valley Mills Dr, Waco, TX 76710",
              coords: [31.54, -97.15],
              miles: 35,
              driveTime: "~50 min",
              driveTimeNote: "Google says 40 min — bus estimate x1.3",
              notes: "24/7",
              mapsUrl: "https://www.google.com/maps/dir/Love's+Travel+Stop,+Troy,+TX/Planet+Fitness,+300+N+Valley+Mills+Dr,+Waco,+TX"
            },
            {
              type: "overnight",
              name: "Flying J Travel Center #739",
              location: "2409 S New Rd, Waco, TX 76711",
              coords: [31.50, -97.18],
              exitInfo: "I-35 Exit 331",
              miles: 5,
              driveTime: "~13 min",
              driveTimeNote: "Google says 10 min — bus estimate x1.3",
              dieselPrice: "$5.39/gal cash · $5.45 credit",
              amenities: ["200 parking spots", "9 diesel lanes", "9 showers", "Denny's", "24/7"],
              starlink: "Huge open lot",
              notes: "Alternative: Cracker Barrel, 4275 Interstate 35 N, Waco, TX 76705 (Exit 339). FILL TANK HERE — limited fuel options near Whitney.",
              mapsUrl: "https://www.google.com/maps/dir/Planet+Fitness,+Waco,+TX/Flying+J+Travel+Center,+2409+S+New+Rd,+Waco,+TX"
            }
          ]
        },
        {
          date: "2026-04-07",
          label: "Day 5 — Tuesday, April 7",
          sunrise: "7:09 AM",
          weather: {
            high: 75,
            low: 54,
            conditions: "Mild, partly cloudy",
            rainChance: "22%",
            wind: "11 mph S",
            notes: "Lake Whitney area — pleasant spring weather. Good for paddleboarding."
          },
          stops: [
            {
              type: "start",
              name: "Flying J, Waco",
              coords: [31.50, -97.18]
            },
            {
              type: "destination",
              name: "Lake Whitney, TX",
              location: "Lake Whitney, TX",
              coords: [31.95, -97.37],
              miles: 35,
              driveTime: "~1 hr",
              driveTimeNote: "Google says 45 min — bus estimate x1.3. Two-lane roads, slower pace.",
              notes: "Route: TX-6 N / FM-933. Staying 1-2 weeks before heading east.",
              mapsUrl: "https://www.google.com/maps/dir/Flying+J+Travel+Center,+Waco,+TX/Lake+Whitney,+TX"
            }
          ]
        }
      ]
    },
    {
      id: "leg2",
      name: "Lake Whitney → Covington, GA",
      startDate: null,
      endDate: null,
      status: "planning",
      color: "#1b4332",
      route: "I-20 corridor: Shreveport, LA → Jackson, MS → Birmingham, AL → Atlanta bypass → Covington, GA",
      duration: "~1 month total, with 5-7 day stays at free camping spots",
      notes: [
        "FREE camping only (dispersed, free state campgrounds)",
        "Near a calm lake for paddle boarding (#1 filter)",
        "Hiking trails nearby is a plus",
        "30 min max off highway",
        "Clear sky for Starlink and solar",
        "Bus-accessible roads (call ranger districts ahead)",
        "Dump stations every 1.5-2 weeks",
        "Harley comes off at each camp to ride around, can take inflatable SUP to nearby lakes"
      ],
      avoids: "Louisiana long bridges (Atchafalaya Basin), steep grades, toll roads, high multi-level overpasses, city streets with red lights/tight corners. Regular interstate through cities is fine. Mississippi River crossing at Vicksburg is OK (~1 mile bridge).",
      preliminaryStops: [
        {
          name: "Kisatchie National Forest",
          location: "Catahoula Ranger District, Louisiana",
          coords: [31.60, -92.60],
          details: "30-day limit, free, longleaf pine",
          phone: "3187653554",
          phoneDisplay: "(318) 765-3554"
        },
        {
          name: "Talladega National Forest",
          location: "Oakmulgee District, Alabama",
          coords: [32.90, -87.20],
          details: "14-day limit, free",
          phone: "2059269765",
          phoneDisplay: "(205) 926-9765"
        },
        {
          name: "Oconee National Forest",
          location: "Near Covington, Georgia",
          coords: [33.40, -83.40],
          details: "14-day limit, free",
          phone: "7064851110",
          phoneDisplay: "(706) 485-7110"
        }
      ],
      destination: {
        name: "Covington, GA",
        coords: [33.60, -83.86]
      }
    }
  ],

  // Fuel cost estimate for Leg 1
  fuelEstimate: {
    totalMiles: 275,
    mpg: 6,
    gallonsNeeded: 46, // 275 / 6, rounded up
    avgPricePerGallon: 5.27, // weighted average of route stops
    estimatedCost: 242, // 46 * 5.27
    note: "Based on ~6 MPG and current diesel prices along the route. Actual cost depends on tank level at start."
  },

  checklist: [
    { text: "Fill diesel tank before leaving Falcon", category: "mechanical" },
    { text: "Check tire pressure (bus + Harley rack)", category: "mechanical" },
    { text: "Check engine coolant level", category: "mechanical" },
    { text: "Secure Harley rack welds (previously broke on I-20)", category: "mechanical" },
    { text: "Call Cracker Barrel San Marcos to confirm overnight: (512) 353-4122", category: "logistics", phone: "5123534122" },
    { text: "Download offline Google Maps: Falcon → San Antonio → Waco → Whitney", category: "tech" },
    { text: "Stock up on groceries", category: "supplies" },
    { text: "Cats: food, water, litter set for 5 travel days", category: "supplies" },
    { text: "Starlink dish: secured for travel", category: "tech" },
    { text: "Solar panels: stowed for travel", category: "tech" },
    { text: "Paddle board: packed for Whitney", category: "supplies" }
  ]
};

// Helper: get all overnight stops for map/progress
function getOvernightStops() {
  const stops = [];
  const leg1 = TRIP_DATA.legs[0];
  for (const day of leg1.days) {
    for (const stop of day.stops) {
      if (stop.type === "overnight" || stop.type === "destination") {
        stops.push({ ...stop, date: day.date, dayLabel: day.label });
      }
    }
  }
  return stops;
}

// Helper: get all stops with coords for map
function getAllStopsWithCoords() {
  const stops = [];
  const leg1 = TRIP_DATA.legs[0];
  for (const day of leg1.days) {
    for (const stop of day.stops) {
      if (stop.coords) {
        stops.push({ ...stop, date: day.date });
      }
    }
  }
  return stops;
}

// Helper: get route coordinates in order
function getRouteCoords() {
  const coords = [];
  const leg1 = TRIP_DATA.legs[0];
  for (const day of leg1.days) {
    for (const stop of day.stops) {
      if (stop.coords && stop.type !== "caution") {
        coords.push(stop.coords);
      }
    }
  }
  return coords;
}

// Helper: calculate trip progress
function getTripProgress() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(TRIP_DATA.legs[0].startDate);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(TRIP_DATA.legs[0].endDate);
  endDate.setHours(0, 0, 0, 0);

  const overnights = getOvernightStops();
  const totalDays = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));
  const daysElapsed = Math.round((today - startDate) / (1000 * 60 * 60 * 24));

  let status, statusClass, currentStop, nextStop;

  if (today < startDate) {
    const daysUntil = Math.round((startDate - today) / (1000 * 60 * 60 * 24));
    status = `Trip starts in ${daysUntil} day${daysUntil !== 1 ? 's' : ''}`;
    statusClass = "status-pre";
    currentStop = null;
    nextStop = overnights[0];
  } else if (today > endDate) {
    status = "Arrived at Lake Whitney!";
    statusClass = "status-arrived";
    currentStop = overnights[overnights.length - 1];
    nextStop = null;
  } else {
    const dayIndex = daysElapsed;
    if (dayIndex >= 0 && dayIndex < overnights.length) {
      currentStop = overnights[dayIndex];
      nextStop = dayIndex + 1 < overnights.length ? overnights[dayIndex + 1] : null;
      status = "On Track";
      statusClass = "status-ontrack";
    } else {
      status = "On Track";
      statusClass = "status-ontrack";
      currentStop = overnights[overnights.length - 1];
      nextStop = null;
    }
  }

  const progress = today < startDate ? 0 :
    today > endDate ? 100 :
    Math.min(100, Math.round((daysElapsed / totalDays) * 100));

  return {
    status,
    statusClass,
    currentStop,
    nextStop,
    progress,
    daysElapsed: Math.max(0, daysElapsed),
    totalDays,
    overnights,
    startDate,
    endDate,
    tripStarted: today >= startDate,
    tripEnded: today > endDate
  };
}
