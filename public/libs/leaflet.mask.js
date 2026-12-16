L.Mask = L.Polygon.extend({
  options: {
    stroke: true,
    color: "#333",
    fillOpacity: 0.3,
    clickable: false,
    outerBounds: new L.LatLngBounds([-90, -360], [90, 360]),
  },

  initialize: function (latLngs, options) {
    var outerBoundsLatLngs = [
      this.options.outerBounds.getSouthWest(),
      this.options.outerBounds.getNorthWest(),
      this.options.outerBounds.getNorthEast(),
      this.options.outerBounds.getSouthEast(),
    ];

    L.Polygon.prototype.initialize.call(
      this,
      [outerBoundsLatLngs, latLngs],
      options,
    );

    // create a div over the map
    this._div = L.DomUtil.create("div", "leaflet-image-layer");
    this._div.style.position = "absolute";
    this._div.style.width = "100%";
    this._div.style.height = "100%";
    this._div.style.zIndex = 1000;
    this._div.style.pointerEvents = "auto";
    this._div.style.cursor = "forbidden";

    // create the svg
    this._svg = L.SVG.create("svg");
    this._svg.style.width = "100%";
    this._svg.style.height = "100%";
    this._svg.style.pointerEvents = "auto";
    this._div.appendChild(this._svg);

    // create the mask
    this._path = L.SVG.create("path");
    this._path.style.stroke = "none";
    this._path.style.fill = "black";
    this._svg.appendChild(this._path);

    // set the mask
    //this._path.setAttribute('d', this._path.getPathString());

    // add the div to the map pane
    //this._map.getPanes().overlayPane.appendChild(this._div);

    // set the clip path
    this._div.style.clipPath = "url(#" + this._path.id + ")";
  },
});

L.mask = function (latLngs, options) {
  return new L.Mask(latLngs, options);
};
