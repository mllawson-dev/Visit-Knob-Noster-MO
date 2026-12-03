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
  sanbornStateStreet: {
    creditPrefix: "Map",
    credit: "Sanborn Map Company, 1922 · Library of Congress via Historic Missouri · Public domain",
    rights: "public-domain",
    creditUrl: "https://historicmissouri.org/files/show/113",
    alt: "1922 Sanborn fire-insurance map of downtown Knob Noster: brick storefronts line both sides of State Street between Bridge and McPherson, labeled bank, drugs, barber, post office, furniture and an opera house above a garage",
  },
  sanbornDowntown: {
    creditPrefix: "Map",
    credit: "Sanborn Map Co., 1922 · Public domain",
    rights: "public-domain",
    creditUrl: "https://historicmissouri.org/files/show/113",
    alt: "Detail of a 1922 Sanborn map showing State Street's brick business blocks, the H. A. Wimer Lumber Co. and the Missionary Baptist Church in downtown Knob Noster",
  },
  b2Liftoff: {
    // Show the whole wingspan; the blurred placeholder fills any letterbox.
    fit: "contain",
    credit: "U.S. Air Force / Airman 1st Class Matthew S. Domingos · Public domain",
    rights: "public-domain",
    creditUrl: "https://www.dvidshub.net/image/8351002/spirit-vigilance-2024",
    alt: "A B-2 Spirit stealth bomber lifting off at Whiteman Air Force Base, its full flying-wing silhouette spread against a pale sky",
  },
  coffeeSknobs: {
    credit: "Katy Trail Creations",
    rights: "owner-confirmed",
    permissionConfirmedBy: "site-owner",
    permissionConfirmedOn: "2026-12-02",
    creditUrl: "https://coffeesknobs.square.site/",
    alt: "The hanging Coffee Sknobs sign outside a dark-painted brick storefront with glass garage-door windows on West McPherson Street",
  },
};

export const PHOTOS = Object.fromEntries(Object.entries(PHOTO_DETAILS).map(([key, photo]) => [key, { ...photo, ...delivery[key] }]));
