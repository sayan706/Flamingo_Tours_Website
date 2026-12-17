/* ==========================================================================
   FLAMINGO TOURS — Framer Motion (motion) + GSAP + 21st.dev Carousels
   ========================================================================== */

const WHATSAPP_DIGITS = "919674070707";

const HERO_SLIDES = [
  { kineticWord: "Horizon.", image: "Assets/Gangtok_Darjeeling.jpg" },
  { kineticWord: "Escape.", image: "Assets/kashmir_trnding.webp" },
  { kineticWord: "Wonder.", image: "Assets/andaman_trending.webp" },
  { kineticWord: "Moment.", image: "Assets/bali.webp" },
];

const TRENDING_CARDS = [
  {
    id: "trend-andaman",
    title: "Andaman Islands",
    subtitle: "Port Blair · Havelock · Neil",
    tag: "Trending Beach",
    imgUrl: "Assets/andaman_trending.webp",
    packageId: "pkg-andaman",
  },
  {
    id: "trend-bhutan",
    title: "Kingdom of Bhutan",
    subtitle: "Thimphu · Punakha · Paro",
    tag: "Himalayan Gem",
    imgUrl: "Assets/bhutan_trending.webp",
    packageId: "pkg-bhutan",
  },
  {
    id: "trend-kashmir",
    title: "Kashmir Valley",
    subtitle: "Srinagar · Gulmarg · Pahalgam",
    tag: "All-Season Classic",
    imgUrl: "Assets/kashmir_trnding.webp",
    packageId: "pkg-kashmir",
  },
  {
    id: "trend-meghalaya",
    title: "Meghalaya & Dawki",
    subtitle: "Shillong · Cherrapunji · Living Bridges",
    tag: "Cloud Country",
    imgUrl: "Assets/meghalaya_trnding.webp",
    packageId: "pkg-meghalaya",
  },
  {
    id: "trend-silkroute",
    title: "Old Silk Route",
    subtitle: "Sillery Gaon · Zuluk · Nathang",
    tag: "Scenic Loops",
    imgUrl: "Assets/SilkRoute_Popular_Package.webp",
    packageId: "pkg-silk-route",
  },
  {
    id: "trend-bali",
    title: "Bali Island Retreat",
    subtitle: "Ubud · Nusa Penida · Uluwatu",
    tag: "International",
    imgUrl: "Assets/bali.webp",
    packageId: "pkg-bali",
  },
  {
    id: "trend-vietnam",
    title: "Vietnam Discovery",
    subtitle: "Ha Long Bay · Da Nang · Hoi An",
    tag: "International",
    imgUrl: "Assets/vietnam.webp",
    packageId: "pkg-vietnam",
  },
  {
    id: "trend-sikkim",
    title: "North Sikkim & Lachung",
    subtitle: "Yumthang · Gurudongmar · Gangtok",
    tag: "Snow & Peaks",
    imgUrl: "Assets/sikkim.jpg",
    packageId: "pkg-sikkim",
  },
  {
    id: "trend-brazil",
    title: "Brazil & Rio Wonders",
    subtitle: "Rio de Janeiro · Iguazu Falls",
    tag: "Bespoke Long-Haul",
    imgUrl: "Assets/brazil.webp",
    packageId: "pkg-brazil",
  },
];

const PACKAGES = [
  {
    id: "pkg-gangtok",
    title: "Gangtok, Darjeeling & Sittong Circuit",
    destination: "Darjeeling · Gangtok · Sittong",
    region: "Himalayas & Northeast",
    duration: "6 Nights / 7 Days",
    days: 7,
    priceInr: 18500,
    image: "Assets/Gangtok_Popular_Package.webp",
    badge: "Most Loved",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour", "Custom Itinerary"],
    bestSeason: "Oct – May",
    highlights: [
      "Tiger Hill sunrise & Darjeeling tea-estate viewpoints",
      "Tsomgo glacial lake, Baba Mandir & MG Marg promenade",
      "Optional serene Sittong orange-orchard village stay",
    ],
    inclusions: ["Verified Hill Hotels", "Private SUV Transfers", "Breakfast & Dinner", "Permit Assistance"],
    itinerary: [
      { day: "Day 1", detail: "NJP / Bagdogra pickup and scenic drive up to Darjeeling." },
      { day: "Day 2", detail: "Tiger Hill dawn, Batasia Loop, Ghoom Monastery & Mall Road." },
      { day: "Day 3", detail: "Teesta river valley transfer to Gangtok with evening MG Marg walk." },
      { day: "Day 4", detail: "Tsomgo Lake & Baba Mandir high-altitude excursion." },
      { day: "Day 5–7", detail: "Sittong orchard hospitality & comfortable return drop." },
    ],
  },
  {
    id: "pkg-pelling",
    title: "Pelling & West Sikkim Kanchenjunga Trail",
    destination: "Pelling · Ravangla · Namchi",
    region: "Himalayas & Northeast",
    duration: "4 Nights / 5 Days",
    days: 5,
    priceInr: 14900,
    image: "Assets/Peiling_Popular_Package.webp",
    badge: "Panoramas",
    rating: 4.9,
    styles: ["Family Holiday", "Honeymoon", "Custom Itinerary"],
    bestSeason: "Oct – Apr",
    highlights: [
      "India's first glass Skywalk at Chenrezig Statue",
      "Pemayangtse Monastery & Khecheopalri Sacred Lake",
      "Buddha Park Ravangla with snow-peak vistas",
    ],
    inclusions: ["Kanchenjunga View Rooms", "Dedicated Cab", "Daily Breakfast", "Sightseeing"],
    itinerary: [
      { day: "Day 1", detail: "Arrival at NJP/Bagdogra and scenic drive to Ravangla Buddha Park." },
      { day: "Day 2", detail: "Pelling Glass Skywalk, Pemayangtse Monastery & Rabdentse Ruins." },
      { day: "Day 3", detail: "Rimbi Waterfalls, Kanchenjunga Falls & Khecheopalri Lake." },
      { day: "Day 4–5", detail: "Namchi Char Dham visit & relaxed departure transfer." },
    ],
  },
  {
    id: "pkg-silk-route",
    title: "Old Silk Route & Zuluk Loops Expedition",
    destination: "Sillery Gaon · Zuluk · Nathang Valley",
    region: "Himalayas & Northeast",
    duration: "4 Nights / 5 Days",
    days: 5,
    priceInr: 13800,
    image: "Assets/SilkRoute_Popular_Package.webp",
    badge: "Offbeat Favorite",
    rating: 5.0,
    styles: ["Group Tour", "Custom Itinerary"],
    bestSeason: "Mar – Jun, Sep – Dec",
    highlights: [
      "32 iconic hairpin bends from Thambi Viewpoint",
      "Kupup Elephant Lake, Old Baba Mandir & Tukla Valley",
      "Warm mountain homestays with fresh home-cooked meals",
    ],
    inclusions: ["All Permits Included", "4x4 Mountain SUV", "All Meals (AP)", "Local Guide"],
    itinerary: [
      { day: "Day 1", detail: "Settle into quiet pine-framed homestays in Sillery Gaon." },
      { day: "Day 2", detail: "Aritar Lampokhari Lake & scenic climb via Padamchen to Zuluk." },
      { day: "Day 3", detail: "Sunrise at Thambi Viewpoint, Nathang Valley & Kupup Lake." },
      { day: "Day 4–5", detail: "Reshikhola riverside morning tea & return drop to NJP." },
    ],
  },
  {
    id: "pkg-sikkim",
    title: "North Sikkim, Lachung & Yumthang Valley",
    destination: "Gangtok · Lachen · Lachung · Yumthang",
    region: "Himalayas & Northeast",
    duration: "5 Nights / 6 Days",
    days: 6,
    priceInr: 21500,
    image: "Assets/sikkim.jpg",
    badge: "High Altitude",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour", "Honeymoon"],
    bestSeason: "Mar – Jun, Oct – Dec",
    highlights: [
      "Gurudongmar glacial lake & Thangu alpine valley",
      "Yumthang Valley of Flowers & Zero Point snowline",
      "Seven Sisters & Naga Waterfalls along North Sikkim highway",
    ],
    inclusions: ["Gangtok & Valley Stays", "Restricted Area Permits", "All Meals in North", "Mountain SUV"],
    itinerary: [
      { day: "Day 1", detail: "Pickup and Gangtok check-in with permit processing." },
      { day: "Day 2", detail: "Drive to Lachen past Seven Sisters Falls & Chungthang." },
      { day: "Day 3", detail: "Early morning Gurudongmar Lake excursion, onward to Lachung." },
      { day: "Day 4–6", detail: "Yumthang Valley & Zero Point snow experience, return via Gangtok." },
    ],
  },
  {
    id: "pkg-meghalaya",
    title: "Meghalaya Abode of Clouds & Dawki",
    destination: "Guwahati · Shillong · Cherrapunji · Dawki",
    region: "Himalayas & Northeast",
    duration: "5 Nights / 6 Days",
    days: 6,
    priceInr: 19800,
    image: "Assets/meghalaya_trnding.webp",
    badge: "Trending",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour", "Honeymoon"],
    bestSeason: "Oct – May",
    highlights: [
      "Glass-clear Umngot River boating at Dawki",
      "Double-Decker Living Root Bridge & Nohkalikai Falls",
      "Mawlynnong cleanest village & Laitlum Grand Canyon",
    ],
    inclusions: ["Boutique Resorts", "Private Touring Cab", "Daily Breakfast", "24/7 Coordinator"],
    itinerary: [
      { day: "Day 1", detail: "Guwahati pickup, Umiam Lake stopover & Shillong Police Bazar." },
      { day: "Day 2", detail: "Cherrapunji waterfalls: Seven Sisters, Nohkalikai & Mawsmai Caves." },
      { day: "Day 3", detail: "Double-Decker Root Bridge trek or Wei Sawdong cascading pools." },
      { day: "Day 4–6", detail: "Mawlynnong, Dawki boating, Krang Suri Falls & departure." },
    ],
  },
  {
    id: "pkg-bhutan",
    title: "Kingdom of Bhutan — Paro & Tiger's Nest",
    destination: "Phuentsholing · Thimphu · Punakha · Paro",
    region: "Himalayas & Northeast",
    duration: "6 Nights / 7 Days",
    days: 7,
    priceInr: 26500,
    image: "Assets/bhutan_trending.webp",
    badge: "Guided",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour", "Custom Itinerary"],
    bestSeason: "Mar – May, Sep – Nov",
    highlights: [
      "Taktsang Tiger's Nest cliffside monastery hike",
      "Dochula Pass 108 chortens & Punakha riverside Dzong",
      "Complete SDF permit & Bagdogra/Hasimara border assistance",
    ],
    inclusions: ["Certified Bhutan Hotels", "Licensed Guide & SUV", "Breakfast & Dinner", "Permit Paperwork"],
    itinerary: [
      { day: "Day 1–2", detail: "Hasimara/Bagdogra pickup, border clearance & climb to Thimphu." },
      { day: "Day 3–4", detail: "Buddha Dordenma, Dochula Pass & Punakha Suspension Bridge." },
      { day: "Day 5–7", detail: "Paro Valley, Tiger's Nest hike & smooth return to India." },
    ],
  },
  {
    id: "pkg-andaman",
    title: "Andaman Emerald Islands & Havelock",
    destination: "Port Blair · Havelock · Neil Island",
    region: "Beaches & Islands",
    duration: "5 Nights / 6 Days",
    days: 6,
    priceInr: 24500,
    image: "Assets/Andaman_Popular_Package.webp",
    badge: "Bestseller",
    rating: 5.0,
    styles: ["Honeymoon", "Family Holiday", "Group Tour"],
    bestSeason: "Oct – May",
    highlights: [
      "Radhanagar Beach sunset & Elephant Beach coral reefs",
      "High-speed private ferry tickets (Makruzz / Nautika)",
      "Cellular Jail Light & Sound Show in Port Blair",
    ],
    inclusions: ["Beachfront Resorts", "Inter-Island Cruise", "Airport & Jetty Transfers", "Daily Breakfast"],
    itinerary: [
      { day: "Day 1", detail: "Port Blair arrival, Corbyn's Cove & Cellular Jail evening show." },
      { day: "Day 2", detail: "Private cruise to Havelock Island & Radhanagar sunset." },
      { day: "Day 3", detail: "Elephant Beach snorkeling, sea-walk or glass-bottom boat." },
      { day: "Day 4–6", detail: "Neil Island Natural Bridge, Bharatpur & return flight transfer." },
    ],
  },
  {
    id: "pkg-goa",
    title: "Goa Sunsets, Heritage & Beach Leisure",
    destination: "North & South Goa",
    region: "Beaches & Islands",
    duration: "4 Nights / 5 Days",
    days: 5,
    priceInr: 13500,
    image: "Assets/Goa_Popular_Package.webp",
    rating: 4.9,
    styles: ["Honeymoon", "Group Tour", "Family Holiday"],
    bestSeason: "Nov – Mar",
    highlights: [
      "Fort Aguada, Chapora cliffs & Baga–Calangute coastline",
      "Old Goa UNESCO basilicas & Mandovi river sunset cruise",
      "Serene South Goa Colva & Palolem beach cove day",
    ],
    inclusions: ["Poolside Resort", "Airport Transfers", "North & South Sightseeing", "Daily Breakfast"],
    itinerary: [
      { day: "Day 1", detail: "Airport/station pickup & relaxed evening by the Arabian Sea." },
      { day: "Day 2", detail: "North Goa forts, Anjuna, Vagator & beachside cafés." },
      { day: "Day 3", detail: "Old Goa churches, Panjim Latin Quarter & river cruise." },
      { day: "Day 4–5", detail: "Peaceful South Goa beaches & departure drop." },
    ],
  },
  {
    id: "pkg-puri",
    title: "Puri Jagannath Dham, Konark & Chilika",
    destination: "Puri · Konark · Chilika Lake",
    region: "Beaches & Islands",
    duration: "3 Nights / 4 Days",
    days: 4,
    priceInr: 8900,
    image: "Assets/Puri_Popular_Package.webp",
    badge: "Weekend Favorite",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour"],
    bestSeason: "Year-round",
    highlights: [
      "Golden Beach sea-facing stay & Jagannath Temple darshan",
      "UNESCO Konark Sun Temple & Marine Drive coastline",
      "Chilika Satapada Irrawaddy dolphin boat safari",
    ],
    inclusions: ["Sea-View Hotel", "AC Cab Transfers", "Breakfast & Dinner", "Darshan Support"],
    itinerary: [
      { day: "Day 1", detail: "Puri station welcome, hotel check-in & Golden Beach evening." },
      { day: "Day 2", detail: "Morning temple darshan & Konark Sun Temple sunset excursion." },
      { day: "Day 3–4", detail: "Chilika lagoon dolphin cruise & relaxed return to Kolkata." },
    ],
  },
  {
    id: "pkg-vizag",
    title: "Vizag Coastline & Araku Valley Hills",
    destination: "Visakhapatnam · Araku · Borra Caves",
    region: "Beaches & Islands",
    duration: "4 Nights / 5 Days",
    days: 5,
    priceInr: 11900,
    image: "Assets/Vizag_Popular_Package.webp",
    rating: 4.9,
    styles: ["Family Holiday", "Group Tour"],
    bestSeason: "Oct – Mar",
    highlights: [
      "Scenic rail ascent through 58 Eastern Ghats tunnels",
      "Borra limestone caves & Araku organic coffee estates",
      "RK Beach, Submarine Museum & Kailasagiri hill ropeway",
    ],
    inclusions: ["Beach & Valley Stays", "AC Sightseeing Cab", "Breakfast & Dinner", "Tour Manager"],
    itinerary: [
      { day: "Day 1", detail: "RK Beach, INS Kursura Submarine Museum & Kailasagiri ropeway." },
      { day: "Day 2", detail: "Borra Caves stalactites, Galikonda viewpoint & coffee museum." },
      { day: "Day 3–5", detail: "Padmapuram Gardens, Rushikonda golden beach & departure." },
    ],
  },
  {
    id: "pkg-sundarban",
    title: "Sundarban Mangrove Safari & River Cruise",
    destination: "Godkhali · Sajnekhali · Dobanki",
    region: "Heritage & Wildlife",
    duration: "2 Nights / 3 Days",
    days: 3,
    priceInr: 6800,
    image: "Assets/Sundarban_Popular_Package.webp",
    badge: "Kolkata Classic",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour"],
    bestSeason: "Oct – Mar",
    highlights: [
      "Private river boat safari through UNESCO mangrove creeks",
      "Sajnekhali, Sudhanyakhali & Dobanki canopy walk",
      "Freshly cooked Bengali cuisine onboard & evening folk show",
    ],
    inclusions: ["Kolkata AC Pickup", "Private Safari Boat", "All Fresh Meals", "Forest Permits"],
    itinerary: [
      { day: "Day 1", detail: "Kolkata pickup to Godkhali jetty, boat boarding & Gosaba visit." },
      { day: "Day 2", detail: "Full-day watchtower creek safari spotting wildlife & kingfishers." },
      { day: "Day 3", detail: "Morning village walk, creek cruise & evening drop in Kolkata." },
    ],
  },
  {
    id: "pkg-kashmir",
    title: "Kashmir Alpine Lakes, Gulmarg & Houseboats",
    destination: "Srinagar · Gulmarg · Pahalgam · Sonamarg",
    region: "Heritage & Wildlife",
    duration: "6 Nights / 7 Days",
    days: 7,
    priceInr: 23900,
    image: "Assets/Kashmir_Popular_Package.webp",
    badge: "Signature",
    rating: 5.0,
    styles: ["Honeymoon", "Family Holiday", "Custom Itinerary"],
    bestSeason: "Mar – Oct, Dec – Feb (Snow)",
    highlights: [
      "Dal Lake cedar houseboat stay & Shikara sunset ride",
      "Gulmarg Gondola Phase 1 & 2 snow-peak ascent",
      "Betaab Valley, Aru Valley & Lidder River in Pahalgam",
    ],
    inclusions: ["Houseboat + 4★ Hotels", "Private SUV/Tempo", "Breakfast & Dinner", "Shikara Ride"],
    itinerary: [
      { day: "Day 1", detail: "Srinagar airport welcome, Dal Lake houseboat & Shikara glide." },
      { day: "Day 2", detail: "Sonamarg Thajiwas Glacier excursion along Sindh River." },
      { day: "Day 3", detail: "Gulmarg Meadow of Flowers & Gondola cable car ride." },
      { day: "Day 4–7", detail: "Pahalgam valleys, Mughal Gardens & airport departure." },
    ],
  },
  {
    id: "pkg-shimla",
    title: "Shimla, Kullu & Manali Snow Crest Tour",
    destination: "Shimla · Kufri · Manali · Solang Valley",
    region: "Heritage & Wildlife",
    duration: "6 Nights / 7 Days",
    days: 7,
    priceInr: 19400,
    image: "Assets/Shimla_Popular_Package.webp",
    rating: 4.9,
    styles: ["Honeymoon", "Family Holiday", "Group Tour"],
    bestSeason: "Mar – Jun, Nov – Feb",
    highlights: [
      "Shimla Ridge heritage walk & Kufri Himalayan peaks",
      "Atal Tunnel & Solang Valley snow adventure zone",
      "Hadimba Cedar Temple & Beas River cafés in Manali",
    ],
    inclusions: ["Mountain Resorts", "Private Cab / Volvo", "Breakfast & Dinner", "Sightseeing"],
    itinerary: [
      { day: "Day 1–2", detail: "Chandigarh/Kalka pickup to Shimla Ridge, Mall Road & Kufri." },
      { day: "Day 3–4", detail: "Kullu Valley scenic drive to Manali & Hadimba Temple." },
      { day: "Day 5–7", detail: "Solang Valley, Atal Tunnel snow experience & return drop." },
    ],
  },
  {
    id: "pkg-bali",
    title: "Bali Private Villas, Ubud & Nusa Penida",
    destination: "Ubud · Seminyak · Nusa Penida · Uluwatu",
    region: "International",
    duration: "5 Nights / 6 Days",
    days: 6,
    priceInr: 44900,
    image: "Assets/bali.webp",
    badge: "Visa Easy",
    rating: 5.0,
    styles: ["Honeymoon", "Custom Itinerary", "Family Holiday"],
    bestSeason: "Apr – Oct",
    highlights: [
      "Tegalalang emerald rice terraces & Bali Swing",
      "Nusa Penida Kelingking Cliff fast-boat island tour",
      "Uluwatu cliffside temple & sunset Kecak fire dance",
    ],
    inclusions: ["4★ Resort + Pool Villa", "Private English Driver", "Fast Boat Tickets", "Visa Support"],
    itinerary: [
      { day: "Day 1", detail: "Denpasar VIP pickup & Seminyak beachfront evening." },
      { day: "Day 2", detail: "Kintamani volcano overlook, coffee farm & Ubud rice terraces." },
      { day: "Day 3", detail: "Nusa Penida speed boat: Kelingking, Angel's Billabong & snorkeling." },
      { day: "Day 4–6", detail: "Tanah Lot, Uluwatu cliff sunset & spa leisure before flight." },
    ],
  },
  {
    id: "pkg-vietnam",
    title: "Vietnam Cruise, Lanterns & Golden Bridge",
    destination: "Hanoi · Ha Long Bay · Da Nang · Hoi An",
    region: "International",
    duration: "6 Nights / 7 Days",
    days: 7,
    priceInr: 49500,
    image: "Assets/vietnam.webp",
    badge: "Top International",
    rating: 5.0,
    styles: ["Family Holiday", "Group Tour", "Honeymoon"],
    bestSeason: "Oct – Apr",
    highlights: [
      "Overnight luxury bay cruise among Ha Long limestone karsts",
      "Ba Na Hills Golden Hands Bridge cable car ascent",
      "Hoi An ancient lantern riverfront & coconut basket boats",
    ],
    inclusions: ["4★ Hotels + Bay Cruise", "Domestic Flight Assist", "E-Visa Guidance", "Private Transfers"],
    itinerary: [
      { day: "Day 1–2", detail: "Hanoi Old Quarter & overnight sailing on Ha Long Bay." },
      { day: "Day 3–4", detail: "Fly to Da Nang, Marble Mountains & Ba Na Hills Golden Bridge." },
      { day: "Day 5–7", detail: "Hoi An lantern evening cruise & smooth return flight." },
    ],
  },
  {
    id: "pkg-indonesia",
    title: "Indonesia Java Temples & Volcano Trails",
    destination: "Yogyakarta · Mount Bromo · Bali",
    region: "International",
    duration: "7 Nights / 8 Days",
    days: 8,
    priceInr: 56000,
    image: "Assets/indonesia.jpg",
    rating: 4.9,
    styles: ["Custom Itinerary", "Honeymoon"],
    bestSeason: "May – Sep",
    highlights: [
      "Borobudur sunrise UNESCO heritage & Prambanan temples",
      "Mount Bromo volcanic crater pre-dawn 4x4 jeep expedition",
      "Unwind on Bali's southern Indian Ocean coastline",
    ],
    inclusions: ["Boutique Stays", "Volcano 4x4 Jeep", "Internal Connections", "24/7 Concierge"],
    itinerary: [
      { day: "Day 1–3", detail: "Yogyakarta heritage, Borobudur sunrise & Prambanan." },
      { day: "Day 4–5", detail: "Mount Bromo caldera jeep tour & crater rim sunrise." },
      { day: "Day 6–8", detail: "Bali coastal relaxation & international departure." },
    ],
  },
  {
    id: "pkg-brazil",
    title: "Brazil Grand Explorer — Rio & Iguazu",
    destination: "Rio de Janeiro · Iguazu Falls · Paraty",
    region: "International",
    duration: "8 Nights / 9 Days",
    days: 9,
    priceInr: 148000,
    image: "Assets/brazil.webp",
    badge: "Bespoke Luxury",
    rating: 5.0,
    styles: ["Custom Itinerary", "Honeymoon"],
    bestSeason: "Apr – Oct",
    highlights: [
      "Christ the Redeemer & Sugarloaf Mountain sunset cable car",
      "Copacabana & Ipanema oceanfront promenade stays",
      "Thundering Iguazu Falls rainforest boardwalk viewpoints",
    ],
    inclusions: ["4★/5★ Oceanfront Hotels", "Guided City & Falls Tours", "Visa & Flight Advisory", "Private Transfers"],
    itinerary: [
      { day: "Day 1–4", detail: "Rio icons: Corcovado, Sugarloaf, Santa Teresa & Copacabana." },
      { day: "Day 5–7", detail: "Iguazu Falls Brazilian & Argentinian panoramic trails." },
      { day: "Day 8–9", detail: "Paraty colonial harbor bay cruise & departure." },
    ],
  },
];

const GALLERY_PHOTOS = [
  { id: 1, url: "Assets/gallery_1.webp", title: "Sunrise Over Misty Peaks", location: "Eastern Himalayas" },
  { id: 2, url: "Assets/gallery_2.webp", title: "Golden Coastline Horizons", location: "Andaman & Bay of Bengal" },
  { id: 3, url: "Assets/gallery_3.webp", title: "Alpine Meadow Trails", location: "Kashmir & Himachal" },
  { id: 4, url: "Assets/gallery_4.webp", title: "Emerald River Bridges", location: "Northeast India" },
  { id: 5, url: "Assets/gallery_5.webp", title: "Heritage Monastery Courtyards", location: "Sikkim & Bhutan" },
  { id: 6, url: "Assets/gallery_6.webp", title: "Lanterns & Coastal Breezes", location: "Southeast Asia" },
  { id: 7, url: "Assets/gallery_7.webp", title: "Mangrove Creek Reflections", location: "Sundarban Delta" },
  { id: 8, url: "Assets/gallery_8.webp", title: "Cloud-Kissed Pine Passes", location: "Old Silk Route" },
  { id: 9, url: "Assets/gallery_9.webp", title: "Turquoise Lagoon Mornings", location: "Havelock Island" },
  { id: 10, url: "Assets/gallery_10.webp", title: "Terraced Tea & Orchard Hills", location: "Darjeeling & Sittong" },
  { id: 11, url: "Assets/gallery_11.webp", title: "Shikara Dusk on Quiet Waters", location: "Dal Lake, Srinagar" },
  { id: 12, url: "Assets/gallery_12.webp", title: "Sunlit Cliffside Escapes", location: "Goa & Vizag" },
  { id: 13, url: "Assets/gallery_13.webp", title: "Sacred Coastal Architecture", location: "Puri & Konark" },
  { id: 14, url: "Assets/gallery_14.webp", title: "Snowline Panorama Drives", location: "North Sikkim" },
  { id: 15, url: "Assets/gallery_15.webp", title: "Group Celebration Moments", location: "Flamingo Travelers" },
];

const GOOGLE_REVIEWS = [
  {
    author: "Debasis Bandyopadhyay",
    meta: "Google Review · 5.0 ★",
    tag: "Custom Holiday",
    text: "Outstanding service with very budget-friendly charges! The travel consultants are highly experienced, knowledgeable, and always ready to provide the best travel solutions. Smooth and hassle-free!",
  },
  {
    author: "Amarendra Nath Das",
    meta: "Google Review · 5.0 ★",
    tag: "Sittong Tour",
    text: "It was very nice having enjoyed our tour with Flamingo Holidays at Sittong. The site, the hospitality and the rooms were tremendously good.",
  },
  {
    author: "Rita Das",
    meta: "Google Review · 5.0 ★",
    tag: "Darjeeling Tour",
    text: "Very good behaviour. Management is also so good. Sweet memories of our Darjeeling tour. #Flamingo is best.",
  },
  {
    author: "Manas Mukherjee",
    meta: "Google Review · 5.0 ★",
    tag: "Family Package",
    text: "Excellent trip, professional tour operator, reasonable price. Recommending everyone to make Flamingo Holidays as your trustable travel partner.",
  },
  {
    author: "Sumona Dey",
    meta: "Google Review · 5.0 ★",
    tag: "Guided Tour",
    text: "Hotel and management are very good, and the guide support throughout our journey was wonderful. Truly memorable experience!",
  },
];

const formatInr = (num) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);

const buildWaUrl = (msg) =>
  `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(msg)}`;

/* Load official Framer Motion (`motion`) vanilla engine safely via ESM */
let motionLib = null;
async function loadMotionEngine() {
  try {
    motionLib = await import("https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm");
  } catch {
    motionLib = null;
  }
  return motionLib;
}

/* --------------------------------------------------------------------------
   1. SCROLL PROGRESS, FLOATING HEADER, FLOATING WHATSAPP & MOBILE DRAWER
   -------------------------------------------------------------------------- */
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");
const floatingWa = document.getElementById("floatingWa");

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 40);
    if (floatingWa) floatingWa.classList.toggle("is-visible", scrollTop > 380);
  },
  { passive: true }
);

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");

function setDrawerOpen(open) {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.classList.toggle("is-open", open);
  mobileMenuBtn.classList.toggle("is-open", open);
  mobileDrawer.setAttribute("aria-hidden", String(!open));
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
  });
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  }
  mobileDrawer.addEventListener("click", (e) => {
    if (e.target === mobileDrawer || e.target.classList.contains("drawer-link")) {
      setDrawerOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   2. ATMOSPHERIC HERO SLIDESHOW, KINETIC WORD & AMBIENT MOTES
   -------------------------------------------------------------------------- */
const heroSlides = Array.from(document.querySelectorAll("#heroSlides .hero-slide"));
const heroKineticWord = document.getElementById("heroKineticWord");
const heroKineticUnderline = document.getElementById("heroKineticUnderline");
const heroMotesContainer = document.getElementById("heroMotes");

let heroIndex = 0;
let heroTimer = null;

function setHeroSlide(idx, animateWord = true) {
  heroIndex = ((idx % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
  heroSlides.forEach((el, i) => el.classList.toggle("is-active", i === heroIndex));

  const slide = HERO_SLIDES[heroIndex];
  if (!slide) return;

  if (heroKineticWord) {
    heroKineticWord.textContent = slide.kineticWord;
    if (animateWord && motionLib) {
      motionLib.animate(
        heroKineticWord,
        {
          opacity: [0, 1],
          transform: ["translateY(22px) scale(0.94)", "translateY(0px) scale(1)"],
          filter: ["blur(12px)", "blur(0px)"],
        },
        { duration: 0.65, easing: [0.22, 1, 0.36, 1] }
      );
      if (heroKineticUnderline) {
        motionLib.animate(
          heroKineticUnderline,
          { transform: ["scaleX(0)", "scaleX(1)"] },
          { duration: 0.72, delay: 0.1, easing: [0.22, 1, 0.36, 1] }
        );
      }
    }
  }
}

function startHeroAutoplay() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => setHeroSlide(heroIndex + 1, true), 5200);
}

function initHeroMotes() {
  if (!heroMotesContainer) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const motes = [];
  for (let i = 0; i < 16; i++) {
    const m = document.createElement("span");
    m.className = "hero-mote";
    const size = 4 + (i % 5) * 2.5;
    m.style.width = `${size}px`;
    m.style.height = `${size}px`;
    m.style.left = `${(i * 19 + 7) % 94}%`;
    m.style.top = `${(i * 23 + 12) % 88}%`;
    m.style.opacity = "0.25";
    heroMotesContainer.appendChild(m);
    motes.push(m);
  }

  if (motionLib) {
    motes.forEach((m, i) => {
      motionLib.animate(
        m,
        {
          transform: [
            "translate3d(0px, 0px, 0px) scale(0.85)",
            `translate3d(${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 6)}px, ${-28 - (i % 3) * 14}px, 0px) scale(1.2)`,
          ],
          opacity: [0.15, 0.65, 0.15],
        },
        {
          duration: 4.5 + (i % 5) * 1.1,
          delay: i * 0.22,
          repeat: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        }
      );
    });
  }
}

startHeroAutoplay();

/* --------------------------------------------------------------------------
   3. 21st.dev CARD FAN CAROUSEL (GSAP Elastic Fan + Hover Spread)
   -------------------------------------------------------------------------- */
function initCardFanCarousel() {
  const container = document.getElementById("fanTrack");
  const dotsWrap = document.getElementById("fanDots");
  const prevBtn = document.getElementById("fanPrevBtn");
  const nextBtn = document.getElementById("fanNextBtn");
  const activeTag = document.getElementById("fanActiveTag");
  const activeTitle = document.getElementById("fanActiveTitle");
  const activeSub = document.getElementById("fanActiveSub");
  const inspectBtn = document.getElementById("fanInspectBtn");

  if (!container || !dotsWrap) return;

  const MAX_VISIBLE = 7;
  const HALF = 3;
  const FAN_POSITIONS = [
    { rot: -21, scale: 0.7756, x: -30, y: 7.3, zIndex: 1 },
    { rot: -14, scale: 0.8498, x: -22, y: 4.0, zIndex: 2 },
    { rot: -7, scale: 0.9346, x: -11, y: 1.3, zIndex: 3 },
    { rot: 0, scale: 1.0, x: 0, y: 0.0, zIndex: 10 },
    { rot: 7, scale: 0.9346, x: 11, y: 1.3, zIndex: 3 },
    { rot: 14, scale: 0.8498, x: 22, y: 4.0, zIndex: 2 },
    { rot: 21, scale: 0.7756, x: 30, y: 7.3, zIndex: 1 },
  ];

  const totalCards = TRENDING_CARDS.length;
  let centerIndex = HALF;
  let isAnimating = false;
  let hasEntered = false;
  let lastDirection = null;
  let prevVisible = new Set();
  let activeHoverSlot = null;

  container.innerHTML = TRENDING_CARDS.map(
    (card, i) => `
    <button type="button" class="fan-card" data-index="${i}" aria-label="Explore ${card.title}">
      <img src="${card.imgUrl}" alt="${card.title}" loading="lazy" />
      <div class="fan-card-overlay">
        <span>${card.tag}</span>
        <strong>${card.title}</strong>
      </div>
    </button>`
  ).join("");

  dotsWrap.innerHTML = TRENDING_CARDS.map(
    (card, i) =>
      `<button type="button" class="fan-dot ${i === centerIndex ? "is-active" : ""}" data-dot="${i}" aria-label="Show ${card.title}"></button>`
  ).join("");

  const cardEls = Array.from(container.querySelectorAll(".fan-card"));
  const dotEls = Array.from(dotsWrap.querySelectorAll(".fan-dot"));

  const getMult = (w) => {
    if (w < 480) return 0.28;
    if (w < 640) return 0.38;
    if (w < 768) return 0.5;
    if (w < 1024) return 0.75;
    return 1.0;
  };

  const getHeightMult = (w) => {
    let idealPx = 38 * 16;
    if (w < 480) idealPx = 22 * 16;
    else if (w < 640) idealPx = 26 * 16;
    else if (w < 768) idealPx = 28 * 16;
    else if (w < 1024) idealPx = 34 * 16;
    const available = window.innerHeight * 0.7;
    return available >= idealPx ? 1 : available / idealPx;
  };

  const getVisibleMap = (center) => {
    const map = new Map();
    for (let slot = 0; slot < MAX_VISIBLE; slot++) {
      const idx = ((center + slot - HALF) % totalCards + totalCards) % totalCards;
      map.set(idx, slot);
    }
    return map;
  };

  const fanBookWaBtn = document.getElementById("fanBookWaBtn");

  const updateActiveMeta = () => {
    const current = TRENDING_CARDS[centerIndex];
    if (!current) return;
    if (activeTag) activeTag.textContent = current.tag;
    if (activeTitle) activeTitle.textContent = current.title;
    if (activeSub) activeSub.textContent = current.subtitle;
    if (fanBookWaBtn) {
      fanBookWaBtn.href = buildWaUrl(
        `Hello Flamingo Tours! I want to book the ${current.title} (${current.subtitle}) tour package.`
      );
    }
    dotEls.forEach((d, i) => d.classList.toggle("is-active", i === centerIndex));
  };

  const applyTransformFallback = (el, target) => {
    el.style.zIndex = String(target.zIndex);
    el.style.opacity = String(target.opacity);
    el.style.transition = "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease";
    el.style.transform = `translate3d(${target.x}, ${target.y}, 0) rotate(${target.rotation}deg) scale(${target.scale})`;
  };

  const renderFan = () => {
    const visibleMap = getVisibleMap(centerIndex);
    const mult = getMult(window.innerWidth);
    const hMult = getHeightMult(window.innerWidth);
    const yMult = Math.min(mult * 1.15, hMult);
    const isFirst = !hasEntered;
    const hasGsap = typeof window.gsap !== "undefined";

    if (isFirst) isAnimating = true;
    let done = 0;
    const onDone = () => {
      if (++done >= visibleMap.size) {
        isAnimating = false;
        if (isFirst) hasEntered = true;
      }
    };

    cardEls.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = prevVisible.has(cardIndex);
      card.classList.toggle("is-center", slot === HALF);

      if (slot !== undefined) {
        const cfg = FAN_POSITIONS[slot];
        const target = {
          x: `${cfg.x * mult}rem`,
          y: `${cfg.y * yMult - 0.85}rem`,
          rotation: cfg.rot,
          scale: cfg.scale,
          opacity: 1,
          zIndex: cfg.zIndex,
        };
        card.style.pointerEvents = "auto";

        if (hasGsap) {
          if (isFirst) {
            window.gsap.set(card, { x: 0, y: `${8 * yMult}rem`, rotation: 0, scale: 0.55, opacity: 0 });
            window.gsap.to(card, {
              ...target,
              duration: 1.1,
              ease: "elastic.out(1.05, 0.78)",
              delay: 0.1 + slot * 0.05,
              onComplete: onDone,
            });
          } else if (!wasVisible) {
            const enterX = lastDirection === "right" ? 36 : -36;
            window.gsap.set(card, {
              x: `${enterX}rem`,
              y: `${cfg.y * yMult - 0.85}rem`,
              rotation: lastDirection === "right" ? 28 : -28,
              scale: 0.55,
              opacity: 0,
            });
            window.gsap.to(card, { ...target, duration: 0.55, ease: "power2.out", onComplete: onDone });
          } else {
            window.gsap.to(card, { ...target, duration: 0.5, ease: "power2.out", onComplete: onDone });
          }
        } else {
          applyTransformFallback(card, target);
          onDone();
        }
      } else {
        card.classList.remove("is-center");
        card.style.pointerEvents = "none";
        if (hasGsap && wasVisible) {
          const exitX = lastDirection === "right" ? -36 : 36;
          window.gsap.to(card, {
            x: `${exitX}rem`,
            opacity: 0,
            scale: 0.5,
            rotation: lastDirection === "right" ? -28 : 28,
            duration: 0.4,
            ease: "power2.in",
            zIndex: 0,
          });
        } else if (hasGsap) {
          window.gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0 });
        } else {
          card.style.opacity = "0";
          card.style.zIndex = "0";
        }
      }
    });

    prevVisible = new Set(visibleMap.keys());
    updateActiveMeta();
  };

  const updateHoverSpread = (hoveredSlot) => {
    if (typeof window.gsap === "undefined" || isAnimating) return;
    const visibleMap = getVisibleMap(centerIndex);
    const mult = getMult(window.innerWidth);
    const hMult = getHeightMult(window.innerWidth);
    const yMult = Math.min(mult * 1.15, hMult);
    const centerSlot = HALF;

    cardEls.forEach((el, idx) => {
      const slot = visibleMap.get(idx);
      if (slot === undefined) return;
      const base = FAN_POSITIONS[slot];
      let tx = base.x * mult;
      let ty = base.y * yMult - 0.85;
      let trot = base.rot;
      let tscale = base.scale;
      let delay = 0;

      if (hoveredSlot !== null) {
        const dist = Math.abs(slot - hoveredSlot);
        delay = dist * 0.02;
        if (slot === hoveredSlot) {
          ty -= 1.8 * yMult;
          tscale *= 1.07;
        } else {
          const normalized = (slot - centerSlot) / centerSlot;
          const push = 7.5 * (1 - Math.abs(normalized)) * (1 + 0.2 * Math.max(0, 3 - dist));
          if (slot < hoveredSlot) {
            tx -= push * mult;
            trot -= 3 / (dist + 1);
          } else {
            tx += push * mult;
            trot += 3 / (dist + 1);
          }
        }
      } else {
        delay = Math.abs(slot - centerSlot) * 0.02;
      }

      window.gsap.to(el, {
        x: `${tx}rem`,
        y: `${ty}rem`,
        rotation: trot,
        scale: tscale,
        duration: 0.48,
        delay,
        ease: "elastic.out(1, 0.75)",
        overwrite: "auto",
      });
      window.gsap.set(el, { zIndex: base.zIndex });
    });
  };

  const fanShell = document.getElementById("fanCarouselShell");
  let fanAutoTimer = null;
  let fanPaused = false;

  const stopFanAutoplay = () => {
    if (fanAutoTimer) {
      clearInterval(fanAutoTimer);
      fanAutoTimer = null;
    }
  };

  const startFanAutoplay = () => {
    stopFanAutoplay();
    fanAutoTimer = setInterval(() => {
      if (!fanPaused && !document.hidden) {
        cycle("right");
      }
    }, 3400);
  };

  const cycle = (dir) => {
    if (isAnimating) return;
    isAnimating = true;
    lastDirection = dir;
    centerIndex = dir === "right" ? (centerIndex + 1) % totalCards : (centerIndex - 1 + totalCards) % totalCards;
    renderFan();
    // Safety guard so autoplay/clicks never remain locked
    setTimeout(() => {
      isAnimating = false;
    }, 700);
  };

  cardEls.forEach((el, idx) => {
    el.addEventListener("mouseenter", () => {
      fanPaused = true;
      const slot = getVisibleMap(centerIndex).get(idx);
      if (slot !== undefined && activeHoverSlot !== slot) {
        activeHoverSlot = slot;
        updateHoverSpread(slot);
      }
    });
    el.addEventListener("click", () => {
      if (idx === centerIndex) {
        const card = TRENDING_CARDS[idx];
        if (card) openPackageModal(card.packageId);
      } else {
        const slot = getVisibleMap(centerIndex).get(idx);
        if (slot !== undefined) {
          lastDirection = slot > HALF ? "right" : "left";
          centerIndex = idx;
          renderFan();
          startFanAutoplay();
        }
      }
    });
  });

  if (fanShell) {
    fanShell.addEventListener("mouseenter", () => {
      fanPaused = true;
    });
    fanShell.addEventListener("mouseleave", () => {
      fanPaused = false;
      activeHoverSlot = null;
      updateHoverSpread(null);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      cycle("left");
      startFanAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      cycle("right");
      startFanAutoplay();
    });
  }
  if (inspectBtn) {
    inspectBtn.addEventListener("click", () => {
      const card = TRENDING_CARDS[centerIndex];
      if (card) openPackageModal(card.packageId);
    });
  }

  dotEls.forEach((d) => {
    d.addEventListener("click", () => {
      const targetIdx = Number(d.dataset.dot || 0);
      if (targetIdx === centerIndex || isAnimating) return;
      lastDirection = targetIdx > centerIndex ? "right" : "left";
      centerIndex = targetIdx;
      renderFan();
      startFanAutoplay();
    });
  });

  window.addEventListener("resize", () => {
    if (!isAnimating) renderFan();
  });

  renderFan();
  startFanAutoplay();
}

/* --------------------------------------------------------------------------
   4. FILTERABLE PACKAGES CATALOG + MOTION STAGGER + ITINERARY MODAL
   -------------------------------------------------------------------------- */
const packagesGrid = document.getElementById("packagesGrid");
const filterBar = document.getElementById("filterBar");
const searchInput = document.getElementById("packageSearchInput");
const sortSelect = document.getElementById("packageSortSelect");
const resultsCount = document.getElementById("resultsCount");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

let activeRegion = "All";
let activeStyle = "All";
let searchQuery = "";
let sortMode = "featured";

function renderPackages(animateCards = false) {
  if (!packagesGrid) return;

  const q = searchQuery.trim().toLowerCase();
  let list = PACKAGES.filter((p) => {
    const matchRegion = activeRegion === "All" || p.region === activeRegion;
    const matchStyle = activeStyle === "All" || p.styles.includes(activeStyle);
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.destination.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.highlights.some((h) => h.toLowerCase().includes(q));
    return matchRegion && matchStyle && matchQuery;
  });

  if (sortMode === "price-asc") list = [...list].sort((a, b) => a.priceInr - b.priceInr);
  else if (sortMode === "price-desc") list = [...list].sort((a, b) => b.priceInr - a.priceInr);
  else if (sortMode === "days-asc") list = [...list].sort((a, b) => a.days - b.days);

  const hasFilters = activeRegion !== "All" || activeStyle !== "All" || q.length > 0;
  if (resetFiltersBtn) resetFiltersBtn.hidden = !hasFilters;
  if (resultsCount) {
    const styleNote = activeStyle !== "All" ? ` · ${activeStyle}` : "";
    resultsCount.textContent = `Showing ${list.length} of ${PACKAGES.length} curated packages${styleNote}`;
  }

  if (!list.length) {
    packagesGrid.innerHTML = `
      <div class="empty-packages">
        <h3>No matching packages found</h3>
        <p>Try clearing your search or ask our Kolkata consultants to design a custom itinerary for your dates.</p>
        <button type="button" class="btn btn-primary btn-sm" id="inlineResetBtn">Show All Packages</button>
      </div>`;
    const inlineReset = document.getElementById("inlineResetBtn");
    if (inlineReset) inlineReset.addEventListener("click", resetPackageFilters);
    return;
  }

  packagesGrid.innerHTML = list
    .map(
      (pkg) => `
    <article class="pkg-card">
      <div class="pkg-media">
        <img src="${pkg.image}" alt="${pkg.title}" loading="lazy" />
        ${pkg.badge ? `<span class="pkg-badge">${pkg.badge}</span>` : ""}
        <span class="pkg-duration">${pkg.duration}</span>
      </div>
      <div class="pkg-body">
        <div class="pkg-region-row">
          <span>${pkg.region}</span>
          <span class="pkg-rating">★ ${pkg.rating.toFixed(1)}</span>
        </div>
        <h3 class="pkg-title">${pkg.title}</h3>
        <p class="pkg-dest">${pkg.destination}</p>
        <ul class="pkg-highlights">
          ${pkg.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="pkg-footer">
          <div class="pkg-price">
            <small>Starting from</small>
            <strong>${formatInr(pkg.priceInr)} <small style="display:inline">/ person</small></strong>
          </div>
          <div class="pkg-actions-row">
            <button type="button" class="btn btn-outline btn-sm" data-open-pkg="${pkg.id}">
              Itinerary
            </button>
            <a
              href="${buildWaUrl(`Hello Flamingo Tours! I want to book "${pkg.title}" (${pkg.duration}, ${formatInr(pkg.priceInr)}).`)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm pkg-wa-btn"
            >
              Book
            </a>
          </div>
        </div>
      </div>
    </article>`
    )
    .join("");

  packagesGrid.querySelectorAll("[data-open-pkg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-pkg");
      if (id) openPackageModal(id);
    });
  });

  if (animateCards && motionLib) {
    const cards = packagesGrid.querySelectorAll(".pkg-card");
    if (cards.length) {
      motionLib.animate(
        cards,
        { opacity: [0, 1], transform: ["translateY(20px) scale(0.97)", "translateY(0px) scale(1)"] },
        { duration: 0.45, delay: motionLib.stagger(0.045), easing: [0.22, 1, 0.36, 1] }
      );
    }
  }
}

function setActiveRegionPill(region) {
  activeRegion = region;
  if (!filterBar) return;
  filterBar.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.region === region);
  });
}

function resetPackageFilters() {
  activeStyle = "All";
  searchQuery = "";
  sortMode = "featured";
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "featured";
  setActiveRegionPill("All");
  renderPackages(true);
}

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    setActiveRegionPill(btn.dataset.region || "All");
    renderPackages(true);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderPackages(false);
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortMode = sortSelect.value;
    renderPackages(true);
  });
}

if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetPackageFilters);

/* Footer quick filters */
document.querySelectorAll("[data-quick-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const region = link.getAttribute("data-quick-filter") || "All";
    setActiveRegionPill(region);
    activeStyle = "All";
    renderPackages(true);
  });
});

/* Package Modal */
const packageModal = document.getElementById("packageModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCloseFooterBtn = document.getElementById("modalCloseFooterBtn");

function openPackageModal(pkgId) {
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  if (!pkg || !packageModal) return;

  document.getElementById("modalImg").src = pkg.image;
  document.getElementById("modalImg").alt = pkg.title;
  document.getElementById("modalRegion").textContent = pkg.region;
  document.getElementById("modalTitle").textContent = pkg.title;
  document.getElementById("modalDest").textContent = pkg.destination;
  document.getElementById("modalDuration").textContent = pkg.duration;
  document.getElementById("modalSeason").textContent = pkg.bestSeason;
  document.getElementById("modalPrice").textContent = `${formatInr(pkg.priceInr)} / person`;

  document.getElementById("modalItinerary").innerHTML = pkg.itinerary
    .map((item) => `<li><strong>${item.day}</strong><span>${item.detail}</span></li>`)
    .join("");
  document.getElementById("modalInclusions").innerHTML = pkg.inclusions
    .map((inc) => `<li>${inc}</li>`)
    .join("");
  document.getElementById("modalHighlights").innerHTML = pkg.highlights
    .map((hi) => `<li>${hi}</li>`)
    .join("");

  const waBtn = document.getElementById("modalWhatsAppBtn");
  if (waBtn) {
    waBtn.href = buildWaUrl(
      `Hello Flamingo Tours! I want to book the "${pkg.title}" (${pkg.duration}, starting ${formatInr(pkg.priceInr)}). Please share details.`
    );
  }

  packageModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePackageModal() {
  if (!packageModal) return;
  packageModal.hidden = true;
  document.body.style.overflow = "";
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePackageModal);
if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener("click", closePackageModal);
if (packageModal) {
  packageModal.addEventListener("click", (e) => {
    if (e.target === packageModal) closePackageModal();
  });
}

/* --------------------------------------------------------------------------
   5. 21st.dev FRAMER MOVEABLE THUMBNAILS CAROUSEL (15 Photos + Spring Drag)
   -------------------------------------------------------------------------- */
function initMoveableThumbnails() {
  const stage = document.getElementById("thumbStage");
  const track = document.getElementById("thumbTrack");
  const filmstrip = document.getElementById("filmstripTrack");
  const prevBtn = document.getElementById("thumbPrevBtn");
  const nextBtn = document.getElementById("thumbNextBtn");
  const counterEl = document.getElementById("thumbCounter");
  const titleEl = document.getElementById("thumbCaptionTitle");
  const locEl = document.getElementById("thumbCaptionLoc");
  const zoomBtn = document.getElementById("thumbZoomBtn");

  if (!stage || !track || !filmstrip) return;

  let currentIdx = 0;
  let isDragging = false;
  let startX = 0;
  let currentDeltaX = 0;
  let dragStartTime = 0;

  track.innerHTML = GALLERY_PHOTOS.map(
    (item) => `
    <div class="thumb-slide">
      <img src="${item.url}" alt="${item.title} — ${item.location}" loading="lazy" draggable="false" />
    </div>`
  ).join("");

  filmstrip.innerHTML = GALLERY_PHOTOS.map(
    (item, i) => `
    <button type="button" class="filmstrip-btn ${i === 0 ? "is-active" : ""}" data-thumb="${i}" aria-label="View ${item.title}">
      <img src="${item.url}" alt="${item.title}" loading="lazy" />
    </button>`
  ).join("");

  const thumbBtns = Array.from(filmstrip.querySelectorAll(".filmstrip-btn"));

  const updateUI = (animateSpring = true) => {
    const stageWidth = stage.offsetWidth || 1;
    const targetX = -currentIdx * stageWidth;

    if (animateSpring && motionLib) {
      motionLib.animate(
        track,
        { transform: `translate3d(${targetX}px, 0, 0)` },
        { type: "spring", stiffness: 280, damping: 28 }
      );
    } else {
      track.style.transition = animateSpring
        ? "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      track.style.transform = `translate3d(${targetX}px, 0, 0)`;
    }

    const photo = GALLERY_PHOTOS[currentIdx];
    if (photo) {
      if (counterEl) {
        counterEl.textContent = `${String(currentIdx + 1).padStart(2, "0")} / ${String(
          GALLERY_PHOTOS.length
        ).padStart(2, "0")}`;
      }
      if (titleEl) titleEl.textContent = photo.title;
      if (locEl) locEl.textContent = photo.location;
    }

    if (prevBtn) prevBtn.disabled = currentIdx === 0;
    if (nextBtn) nextBtn.disabled = currentIdx === GALLERY_PHOTOS.length - 1;

    thumbBtns.forEach((btn, i) => btn.classList.toggle("is-active", i === currentIdx));

    const centerOffset = (GALLERY_PHOTOS.length - 1) / 2 - currentIdx;
    filmstrip.style.transform = `translateX(${centerOffset * 18}px)`;
  };

  const setIndex = (idx) => {
    currentIdx = Math.max(0, Math.min(GALLERY_PHOTOS.length - 1, idx));
    updateUI(true);
  };

  const thumbShell = document.getElementById("thumbCarousel");
  let thumbAutoTimer = null;
  let thumbPaused = false;

  const startThumbAutoplay = () => {
    if (thumbAutoTimer) clearInterval(thumbAutoTimer);
    thumbAutoTimer = setInterval(() => {
      if (!thumbPaused && !isDragging && !document.hidden) {
        const next = (currentIdx + 1) % GALLERY_PHOTOS.length;
        setIndex(next);
      }
    }, 4200);
  };

  if (thumbShell) {
    thumbShell.addEventListener("mouseenter", () => {
      thumbPaused = true;
    });
    thumbShell.addEventListener("mouseleave", () => {
      thumbPaused = false;
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      setIndex(currentIdx - 1);
      startThumbAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      setIndex(currentIdx + 1);
      startThumbAutoplay();
    });
  }

  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setIndex(Number(btn.dataset.thumb || 0));
      startThumbAutoplay();
    });
  });

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    isDragging = true;
    startX = e.clientX;
    currentDeltaX = 0;
    dragStartTime = performance.now();
    track.style.transition = "none";
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    currentDeltaX = e.clientX - startX;
    const stageWidth = stage.offsetWidth || 1;
    const resistance =
      (currentIdx === 0 && currentDeltaX > 0) ||
      (currentIdx === GALLERY_PHOTOS.length - 1 && currentDeltaX < 0)
        ? 0.28
        : 1;
    track.style.transform = `translate3d(${-currentIdx * stageWidth + currentDeltaX * resistance}px, 0, 0)`;
  });

  const finishDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    const elapsed = Math.max(16, performance.now() - dragStartTime);
    const velocity = (currentDeltaX / elapsed) * 1000;
    const stageWidth = stage.offsetWidth || 1;

    let nextIdx = currentIdx;
    if (Math.abs(velocity) > 500) {
      nextIdx = velocity > 0 ? currentIdx - 1 : currentIdx + 1;
    } else if (Math.abs(currentDeltaX) > stageWidth * 0.22) {
      nextIdx = currentDeltaX > 0 ? currentIdx - 1 : currentIdx + 1;
    }
    setIndex(nextIdx);
  };

  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);

  window.addEventListener("resize", () => updateUI(false));

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const openLightbox = () => {
    const photo = GALLERY_PHOTOS[currentIdx];
    if (!photo || !lightboxModal) return;
    document.getElementById("lightboxImg").src = photo.url;
    document.getElementById("lightboxImg").alt = photo.title;
    document.getElementById("lightboxTitle").textContent = photo.title;
    document.getElementById("lightboxLocation").textContent = photo.location;
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
  };

  if (zoomBtn) zoomBtn.addEventListener("click", openLightbox);
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePackageModal();
      closeLightbox();
    }
  });

  updateUI(false);
  startThumbAutoplay();
}

/* --------------------------------------------------------------------------
   6. VERIFIED GOOGLE REVIEWS MARQUEE
   -------------------------------------------------------------------------- */
function initReviewsMarquee() {
  const track = document.getElementById("reviewsTrack");
  if (!track) return;
  const allCards = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];
  track.innerHTML = allCards
    .map(
      (rev) => `
    <article class="review-card">
      <div class="review-top">
        <span class="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
        <span class="review-tag">${rev.tag}</span>
      </div>
      <p class="review-text">“${rev.text}”</p>
      <div class="review-author">
        <strong>${rev.author}</strong>
        <span>${rev.meta}</span>
      </div>
    </article>`
    )
    .join("");
}

/* --------------------------------------------------------------------------
   7. FRAMER MOTION (`motion`) KINETIC ENTRANCE, SCROLL PARALLAX & REVEALS
   -------------------------------------------------------------------------- */
function initMotionOrchestration() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  // Hero staggered entrance with Framer Motion (`motion`)
  const heroStaggers = document.querySelectorAll("[data-hero-stagger]");
  if (motionLib && heroStaggers.length) {
    motionLib.animate(
      heroStaggers,
      { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"], filter: ["blur(6px)", "blur(0px)"] },
      { duration: 0.82, delay: motionLib.stagger(0.095), easing: [0.22, 1, 0.36, 1] }
    );
  }
  if (motionLib && heroKineticUnderline) {
    motionLib.animate(
      heroKineticUnderline,
      { transform: ["scaleX(0)", "scaleX(1)"] },
      { duration: 0.9, delay: 0.4, easing: [0.22, 1, 0.36, 1] }
    );
  }

  // Scroll-linked parallax on Hero background and About photo
  const heroSlidesWrap = document.getElementById("heroSlides");
  const aboutImg = document.querySelector("#aboutParallaxFrame img");
  if (motionLib && typeof motionLib.scroll === "function") {
    if (heroSlidesWrap) {
      motionLib.scroll(
        motionLib.animate(heroSlidesWrap, { transform: ["translateY(0px)", "translateY(64px)"] }),
        { target: document.getElementById("hero"), offset: ["start start", "end start"] }
      );
    }
    if (aboutImg) {
      motionLib.scroll(
        motionLib.animate(aboutImg, { transform: ["translateY(-18px)", "translateY(18px)"] }),
        { target: document.getElementById("about"), offset: ["start end", "end start"] }
      );
    }
  }

  // Viewport staggered reveals via IntersectionObserver + Motion
  const targets = Array.from(document.querySelectorAll("[data-reveal], [data-reveal-card]"));
  if (targets.length && "IntersectionObserver" in window) {
    targets.forEach((el) => el.classList.add("will-animate"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (motionLib) {
              motionLib.animate(
                entry.target,
                { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
                { duration: 0.62, delay: Math.min(idx * 0.05, 0.25), easing: [0.22, 1, 0.36, 1] }
              );
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  // Animated counters in About section
  const counters = Array.from(document.querySelectorAll("[data-counter]"));
  if (counters.length && "IntersectionObserver" in window) {
    const cObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const targetVal = Number(el.getAttribute("data-counter") || 0);
          const suffix = el.getAttribute("data-suffix") || "";
          const start = performance.now();
          const duration = 900;
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(targetVal * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          cObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cObserver.observe(c));
  }
}

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */
async function boot() {
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  await loadMotionEngine();
  initHeroMotes();
  renderPackages(false);
  initCardFanCarousel();
  initMoveableThumbnails();
  initReviewsMarquee();
  initMotionOrchestration();
}

boot();
