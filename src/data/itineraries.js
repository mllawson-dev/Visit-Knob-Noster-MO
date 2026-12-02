export const FEATURED_STOPS = [
  { time: "Morning", title: "Morning at the park", duration: "Allow 1–2 hours", photo: "creek", to: "/state-park", description: "Begin with a woodland walk at Knob Noster State Park. Choose a trail that suits your pace, using the official map for current routes and conditions." },
  { time: "Afternoon", title: "Afternoon around town", duration: "Allow 2–3 hours", photo: "sanbornDowntown", to: "/downtown", description: "Head to State Street for a browse and something to eat. Coffee Sknobs, local shops, and Jack’s Legacy are places to consider; check opening hours before setting out." },
  { time: "Before heading home", title: "A little more quiet", duration: "Allow 30–60 minutes", photo: "lakeshore", to: "/state-park", description: "Return to the park for a quiet moment beside the water. Plan this last stop around daylight, posted park hours, and any closures." },
];

export const ITINERARIES = [
  {
    id: "panel-day",
    duration: "One Day",
    name: "The Perfect Day",
    tabSub: "Woodland, local discoveries, and a little time by the water.",
    tags: ["Full Day", "First-Timer", "Park + Town"],
    days: [{ rows: FEATURED_STOPS }],
  },
  {
    id: "panel-weekend",
    duration: "Two Days",
    name: "Weekend Getaway",
    tabSub: "Camp in the park and take it slow over a full weekend.",
    tags: ["2 Days", "Camping", "Outdoors-Heavy"],
    days: [
      {
        label: "Day One",
        rows: [
          {
            time: "Early PM",
            title: "Arrive & set up camp",
            description: "Check in at the state park campground, pick a level, shaded site, and get settled before the trails fill up.",
          },
          {
            time: "Late PM",
            title: "Hike the McAdoo Trail System",
            description: "Take on the park's rugged five-mile hiking and equestrian route while the light is good—then save a shorter trail for tomorrow.",
          },
          {
            time: "Evening",
            title: "A downtown stop, then back to camp",
            description: "Choose an open food or drink stop around State Street, then return to the campground for the night.",
          },
        ],
      },
      {
        label: "Day Two",
        rows: [
          {
            time: "Morning",
            title: "Fish Lake Buteo or Clearfork Lake",
            description: "Bank fish or paddle a kayak out at sunrise, when the lakes are calmest — bring your Missouri fishing license.",
          },
          {
            time: "Midday",
            title: "Break camp, then browse downtown",
            description: "Pack up and head into Knob Noster for lunch and a slow walk through the antique shops.",
          },
          {
            time: "Afternoon",
            title: "Check Whiteman's official news",
            description: "Before heading home, read the base's official news or tour guidance and enjoy any aircraft activity only from safe, lawful public areas.",
          },
        ],
      },
    ],
  },
  {
    id: "panel-spotter",
    duration: "Half Day",
    name: "Aviation & Town Route",
    tabSub: "A respectful, public-access route for aviation-curious visitors.",
    tags: ["Half Day", "Aviation", "Check Access"],
    days: [
      {
        rows: [
          {
            time: "Before",
            title: "Start with official guidance",
            description: "Read Whiteman's current base-access and tour information. There is no published visitor flight schedule, and routine operations can change without notice.",
          },
          {
            time: "Midday",
            title: "Spend time downtown",
            description: "Choose an open coffee or lunch stop from the current Chamber directory, then browse one or two State Street shops.",
          },
          {
            time: "Afternoon",
            title: "Enjoy the aviation landscape safely",
            description: "Aircraft may be visible from public areas around the community. Stay off road shoulders and private property, obey signs, and never photograph or approach restricted areas.",
          },
          {
            time: "Late PM",
            title: "An optional taproom stop",
            description: "If opening hours line up, stop at Lost Art Taproom on State Street before heading home.",
          },
        ],
      },
    ],
  },
];
