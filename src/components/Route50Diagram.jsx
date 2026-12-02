// Schematic, not to scale. Geometry mirrors DRIVE_TIMES in src/data/routes.js:
// Kansas City, Warrensburg and Sedalia are on U.S. 50; Columbia comes in via
// I-70 west, then MO-23 south into Knob Noster.
export default function Route50Diagram() {
  return (
    <figure className="route-map route-50-diagram">
      <svg viewBox="0 0 640 340" role="img" aria-labelledby="route50-title route50-description">
        <title id="route50-title">Find Knob Noster along U.S. Route 50</title>
        <desc id="route50-description">From west to east along U.S. 50: Kansas City, about 68 miles; Warrensburg, about 9 miles; Knob Noster; and Sedalia, about 11 miles. From Columbia, about 85 miles, take I-70 west, then Route 23 south into Knob Noster. Schematic, not to scale.</desc>

        {/* I-70 to the north, and MO-23 down into town */}
        <path className="route50-alt" d="M60 226 C60 140 92 96 172 96 H572" />
        <path className="route50-branch" d="M336 226 V96" />
        <rect className="route50-shield-box route50-shield-box--alt" x="450" y="83" width="54" height="26" rx="2" />
        <text className="route50-shield route50-shield--alt" x="477" y="101" textAnchor="middle">I-70</text>
        <rect className="route50-shield-box route50-shield-box--alt" x="348" y="146" width="62" height="26" rx="2" />
        <text className="route50-shield route50-shield--alt" x="379" y="164" textAnchor="middle">MO-23</text>

        {/* U.S. 50 trunk */}
        <path className="route50-main" d="M40 226H604" />
        <path className="route50-arrow" d="M594 217 608 226 594 235" />
        <rect className="route50-shield-box" x="512" y="178" width="76" height="32" rx="2" />
        <text className="route50-shield" x="550" y="200" textAnchor="middle">US 50</text>

        <g className="route50-stops">
          <circle cx="60" cy="226" r="8" /><circle cx="190" cy="226" r="8" /><circle cx="482" cy="226" r="8" /><circle cx="580" cy="96" r="8" />
        </g>
        <circle className="route50-town-ring" cx="336" cy="226" r="20" />
        <circle className="route50-town" cx="336" cy="226" r="12" />

        <g className="route50-labels">
          <text x="60" y="268" textAnchor="middle">Kansas City</text>
          <text x="190" y="204" textAnchor="middle">Warrensburg</text>
          <text x="482" y="268" textAnchor="middle">Sedalia</text>
          <text x="580" y="66" textAnchor="middle">Columbia</text>
        </g>
        <g className="route50-small">
          <text x="60" y="290" textAnchor="middle">68 MI · WEST</text>
          <text x="190" y="182" textAnchor="middle">9 MI · WEST</text>
          <text x="482" y="290" textAnchor="middle">11 MI · EAST</text>
          <text x="580" y="44" textAnchor="middle">85 MI · VIA I-70</text>
        </g>
        <text className="route50-highlight" x="336" y="276" textAnchor="middle">Knob Noster</text>
        <text className="route50-here" x="336" y="300" textAnchor="middle">YOU’RE HERE</text>
      </svg>
      <figcaption>U.S. 50 links Kansas City, Warrensburg and Sedalia. From Columbia, take I-70 west to Route 23 south. For orientation only · Not to scale.</figcaption>
    </figure>
  );
}
