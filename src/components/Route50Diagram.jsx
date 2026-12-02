export default function Route50Diagram() {
  return (
    <figure className="route-map route-50-diagram">
      <svg viewBox="0 0 600 320" role="img" aria-labelledby="route50-title route50-description">
        <title id="route50-title">Find Knob Noster along U.S. Route 50</title>
        <desc id="route50-description">From west to east: Kansas City, Warrensburg, Knob Noster, and Sedalia. Columbia is northeast, reached by connecting roads rather than Route 50. Schematic, not to scale.</desc>
        <path className="route50-main" d="M35 180H565" />
        <path className="route50-branch" d="M490 180V85H550" />
        <g className="route50-stops"><circle cx="55" cy="180" r="7" /><circle cx="220" cy="180" r="7" /><circle cx="490" cy="180" r="7" /><circle cx="550" cy="85" r="7" /></g>
        <circle className="route50-town" cx="350" cy="180" r="12" />
        <g className="route50-labels"><text x="30" y="215">Kansas City</text><text x="220" y="242" textAnchor="middle">Warrensburg</text><text x="490" y="215" textAnchor="middle">Sedalia</text><text x="550" y="55" textAnchor="end">Columbia</text></g>
        <text className="route50-highlight" x="350" y="148" textAnchor="middle">Knob Noster</text>
        <text className="route50-small" x="35" y="285">WEST</text><text className="route50-small" x="565" y="285" textAnchor="end">EAST</text>
        <text className="route50-small" x="474" y="116" textAnchor="end">CONNECTING ROADS</text>
        <rect x="74" y="117" width="82" height="35" rx="2" /><text className="route50-shield" x="115" y="140" textAnchor="middle">US 50</text>
      </svg>
      <figcaption>Route 50 connects the towns. Columbia is reached via connecting roads. For orientation only · Not to scale.</figcaption>
    </figure>
  );
}
