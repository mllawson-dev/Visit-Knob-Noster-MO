import delivery from "./photoDelivery.json";

const PHOTO_DETAILS = {
  prairie: {
    credit: "Knob Noster State Park · Public domain",
    rights: "public-domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:KnobNoster-1.jpg",
    alt: "Lake and wooded shoreline at Knob Noster State Park",
  },
  forestTrail: {
    credit: "Knob Noster State Park · Public domain",
    rights: "public-domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:KnobNoster-4.jpg",
    alt: "Kayakers on a lake surrounded by woodland at Knob Noster State Park",
  },
  picnic: {
    credit: "Knob Noster State Park · Public domain",
    rights: "public-domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:KnobNoster-2.jpg",
    alt: "Picnic tables and grills beneath trees at Knob Noster State Park",
  },
  woodland: {
    credit: "Knob Noster State Park · Public domain",
    rights: "public-domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:KnobNoster-3.jpg",
    alt: "Sunlight filtering through leafy woodland at Knob Noster State Park",
  },
  creek: {
    credit: "Knob Noster State Park",
    rights: "owner-confirmed",
    permissionConfirmedBy: "site-owner",
    permissionConfirmedOn: "2026-12-01",
    creditUrl: "https://mostateparks.com/park/knob-noster-state-park",
    alt: "A shaded creek winding beneath the woodland canopy at Knob Noster State Park",
  },
  lakeshore: {
    credit: "Knob Noster State Park",
    rights: "owner-confirmed",
    permissionConfirmedBy: "site-owner",
    permissionConfirmedOn: "2026-12-01",
    creditUrl: "https://mostateparks.com/park/knob-noster-state-park",
    alt: "Grassy lakeshore reflected in calm water at Knob Noster State Park",
  },
  butterfly: {
    credit: "Knob Noster State Park",
    rights: "owner-confirmed",
    permissionConfirmedBy: "site-owner",
    permissionConfirmedOn: "2026-12-01",
    creditUrl: "https://mostateparks.com/park/knob-noster-state-park",
    alt: "An orange butterfly feeding on white flowers at Knob Noster State Park",
  },
  b2Sunset: {
    position: "35% 50%",
    credit: "U.S. Air Force / Senior Airman Noah D. Coger · Public domain",
    rights: "public-domain",
    creditUrl: "https://www.dvidshub.net/image/7520829/b-2-bombers-train-with-luke-afb-fighters",
    alt: "A Whiteman-based B-2 Spirit flying against sunlit clouds over Luke Air Force Base in Arizona",
  },
};

export const PHOTOS = Object.fromEntries(Object.entries(PHOTO_DETAILS).map(([key, photo]) => [key, { ...photo, ...delivery[key] }]));
