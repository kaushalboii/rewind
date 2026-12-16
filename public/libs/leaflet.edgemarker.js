(function (L) {
  "use strict";
  var classToExtend = "Class";
  if (L.version.charAt(0) !== "0") {
    classToExtend = "Layer";
  }

  L.EdgeMarker = L[classToExtend].extend({
    options: {
      distanceOpacity: false,
      distanceOpacityFactor: 4,
      layerGroup: null,
      rotateIcons: true,
      findEdge: function (map) {
        return L.bounds([0, 0], map.getSize());
      },
    },

    initialize: function (options) {
      L.setOptions(this, options);
      this._markers = {}; // Object to store markers
    },

    addTo: function (map) {
      this._map = map;

      if (typeof map._getFeatures !== "function") {
        L.extend(map, {
          _getFeatures: function () {
            var out = [];
            for (var l in this._layers) {
              if (typeof this._layers[l].getLatLng !== "undefined") {
                out.push(this._layers[l]);
              }
            }
            return out;
          },
        });
      }

      map.on("move", this._addEdgeMarkers, this);
      map.on("viewreset", this._addEdgeMarkers, this);

      this._addEdgeMarkers();

      map.addLayer(this);

      return this;
    },

    destroy: function () {
      if (this._map && this._borderMarkerLayer) {
        this._map.off("move", this._addEdgeMarkers, this);
        this._map.off("viewreset", this._addEdgeMarkers, this);

        this._borderMarkerLayer.clearLayers();
        this._map.removeLayer(this._borderMarkerLayer);

        delete this._map._getFeatures;

        this._borderMarkerLayer = undefined;
      }
    },

    onClick: function (e) {
      this._map.setView(e.target.options.latlng, this._map.getZoom());
    },

    onAdd: function () {},

    _borderMarkerLayer: undefined,

    _addEdgeMarkers: function () {
      if (typeof this._borderMarkerLayer === "undefined") {
        this._borderMarkerLayer = new L.LayerGroup();
      }

      var features = [];
      if (this.options.layerGroup != null) {
        features = this.options.layerGroup.getLayers();
      } else {
        features = this._map._getFeatures();
      }

      var mapPixelBounds = this.options.findEdge(this._map);

      var markerWidth = 80; // Width of the image
      var markerHeight = 80; // Height of the image

      for (var uid in this._markers) {
        this._markers[uid].marker.getElement().style.display = "none";
      }

      for (var i = 0; i < features.length; i++) {
        var currentMarkerPosition = this._map.latLngToContainerPoint(
          features[i].getLatLng(),
        );

        if (
          currentMarkerPosition.y < mapPixelBounds.min.y ||
          currentMarkerPosition.y > mapPixelBounds.max.y ||
          currentMarkerPosition.x > mapPixelBounds.max.x ||
          currentMarkerPosition.x < mapPixelBounds.min.x
        ) {
          var x = currentMarkerPosition.x;
          var y = currentMarkerPosition.y;
          var markerDistance;

          var center = mapPixelBounds.getCenter();
          var rad = Math.atan2(center.y - y, center.x - x);
          var rad2TopLeftcorner = Math.atan2(
            center.y - mapPixelBounds.min.y,
            center.x - mapPixelBounds.min.x,
          );

          if (
            Math.abs(rad) > rad2TopLeftcorner &&
            Math.abs(rad) < Math.PI - rad2TopLeftcorner
          ) {
            if (y < center.y) {
              y = mapPixelBounds.min.y + markerHeight / 2;
              x = center.x - (center.y - y) / Math.tan(Math.abs(rad));
              markerDistance = currentMarkerPosition.y - mapPixelBounds.y;
            } else {
              y = mapPixelBounds.max.y - markerHeight / 2;
              x = center.x - (y - center.y) / Math.tan(Math.abs(rad));
              markerDistance = -currentMarkerPosition.y;
            }
          } else {
            if (x < center.x) {
              x = mapPixelBounds.min.x + markerWidth / 2;
              y = center.y - (center.x - x) * Math.tan(rad);
              markerDistance = -currentMarkerPosition.x;
            } else {
              x = mapPixelBounds.max.x - markerWidth / 2;
              y = center.y + (x - center.x) * Math.tan(rad);
              markerDistance = currentMarkerPosition.x - mapPixelBounds.x;
            }
          }

          if (y < mapPixelBounds.min.y + markerHeight / 2) {
            y = mapPixelBounds.min.y + markerHeight / 2;
          } else if (y > mapPixelBounds.max.y - markerHeight / 2) {
            y = mapPixelBounds.max.y - markerHeight / 2;
          }

          if (x > mapPixelBounds.max.x - markerWidth / 2) {
            x = mapPixelBounds.max.x - markerWidth / 2;
          } else if (x < markerWidth / 2) {
            x = mapPixelBounds.min.x + markerWidth / 2;
          }

          var newOptions = this.options;
          if (this.options.distanceOpacity) {
            newOptions.fillOpacity =
              (100 - markerDistance / this.options.distanceOpacityFactor) / 100;
          }

          if (this.options.rotateIcons) {
            var angle = (rad / Math.PI) * 180;
            newOptions.angle = angle;
          }

          var ref = { latlng: features[i].getLatLng() };
          newOptions = L.extend({}, newOptions, ref);

          let paddingValue = 10 * 2;

          let uid = features[i].options.dataPoi.uid;

          if (this._markers[uid]) {
            const markerElement = this._markers[uid].marker.getElement();
            if (markerElement) {
              markerElement.style.display = "block";

              const arrowElement = markerElement.querySelector(
                ".edge-marker-custom__arrow",
              );
              if (arrowElement) {
                arrowElement.style.transform = `rotate(${45 + newOptions.angle}deg) translate(-50%, 50%)`;
              }

              this._markers[uid].marker.setLatLng(
                this._map.containerPointToLatLng([x, y]),
              );
            }
          } else {
            const thumbnailUrl = features[
              i
            ].options.dataPoi.thumbnail.startsWith("https://images.prismic.io")
              ? features[i].options.dataPoi.thumbnail +
                "&q=100&w=100&h=100&fit=crop"
              : features[i].options.dataPoi.thumbnail;

            var markerDiv = L.divIcon({
              className: "edge-marker-div",
              html: `
                <div class="edge-marker-custom"  style="width: ${markerWidth - paddingValue}px; height: ${markerHeight - paddingValue}px; ">
                  <div class="edge-marker-custom__arrow" style="transform: rotate(${45 + newOptions.angle}deg) translate(-50%, 50%)"></div>
                  <img src="${thumbnailUrl}">
                  <div class="edge-marker-custom__backdrop" ></div>
                  <div class="edge-marker-custom__cartel">
                      <h3>${features[i].options.dataPoi.title}</h3>
                     <h6 style="display: ${features[i].options.dataPoi.postal ? "flex" : "none"}">${features[i].options.dataPoi.postal}</h6>
                  </div>
                </div>  
              `,
              iconSize: [markerWidth, markerHeight],
              iconAnchor: [markerWidth / 2, markerHeight / 2],
            });

            var marker = L.marker(this._map.containerPointToLatLng([x, y]), {
              icon: markerDiv,
              ...newOptions,
            }).addTo(this._borderMarkerLayer);

            marker.on("click", this.onClick, marker);
            this._markers[uid] = { marker };
          }
        }
      }

      if (!this._map.hasLayer(this._borderMarkerLayer)) {
        this._borderMarkerLayer.addTo(this._map);
      }
    },
  });

  L.RotatedMarker = L.Marker.extend({
    options: {
      angle: 0,
    },

    statics: {
      TRANSFORM_ORIGIN: L.DomUtil.testProp([
        "transformOrigin",
        "WebkitTransformOrigin",
        "OTransformOrigin",
        "MozTransformOrigin",
        "msTransformOrigin",
      ]),
    },

    _initIcon: function () {
      L.Marker.prototype._initIcon.call(this);

      this._icon.style[L.RotatedMarker.TRANSFORM_ORIGIN] = "50% 50%";
    },

    _setPos: function (pos) {
      L.Marker.prototype._setPos.call(this, pos);

      if (L.DomUtil.TRANSFORM) {
        this._icon.style[L.DomUtil.TRANSFORM] +=
          " rotate(" + this.options.angle + "deg)";
      } else if (L.Browser.ie) {
        var rad = this.options.angle * (Math.PI / 180),
          costheta = Math.cos(rad),
          sintheta = Math.sin(rad);
        this._icon.style.filter +=
          " progid:DXImageTransform.Microsoft.Matrix(sizingMethod='auto expand', M11=" +
          costheta +
          ", M12=" +
          -sintheta +
          ", M21=" +
          sintheta +
          ", M22=" +
          costheta +
          ")";
      }
    },

    setAngle: function (ang) {
      this.options.angle = ang;
    },
  });

  L.rotatedMarker = function (pos, options) {
    return new L.RotatedMarker(pos, options);
  };

  L.edgeMarker = function (options) {
    return new L.EdgeMarker(options);
  };
})(L);
