var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_buiding_1 = new ol.format.GeoJSON();
var features_buiding_1 = format_buiding_1.readFeatures(json_buiding_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buiding_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buiding_1.addFeatures(features_buiding_1);
var lyr_buiding_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buiding_1, 
                style: style_buiding_1,
                popuplayertitle: 'buiding',
                interactive: true,
                title: '<img src="styles/legend/buiding_1.png" /> buiding'
            });
var format_road_2 = new ol.format.GeoJSON();
var features_road_2 = format_road_2.readFeatures(json_road_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_road_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_road_2.addFeatures(features_road_2);
var lyr_road_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_road_2, 
                style: style_road_2,
                popuplayertitle: 'road',
                interactive: true,
    title: 'road<br />\
    <img src="styles/legend/road_2_0.png" /> ถนนโรงยิม<br />\
    <img src="styles/legend/road_2_1.png" /> ถนนหน้าแฟลต<br />\
    <img src="styles/legend/road_2_2.png" /> ถนนหลัก<br />' });
var format_area_3 = new ol.format.GeoJSON();
var features_area_3 = format_area_3.readFeatures(json_area_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_area_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area_3.addFeatures(features_area_3);
var lyr_area_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area_3, 
                style: style_area_3,
                popuplayertitle: 'area',
                interactive: true,
                title: '<img src="styles/legend/area_3.png" /> area'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_buiding_1.setVisible(true);lyr_road_2.setVisible(true);lyr_area_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_buiding_1,lyr_road_2,lyr_area_3];
lyr_buiding_1.set('fieldAliases', {'id': 'id', 'department': 'department', });
lyr_road_2.set('fieldAliases', {'id': 'id', 'name': 'name', 'distance': 'distance', });
lyr_area_3.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_buiding_1.set('fieldImages', {'id': 'TextEdit', 'department': 'TextEdit', });
lyr_road_2.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'distance': 'TextEdit', });
lyr_area_3.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_buiding_1.set('fieldLabels', {'id': 'hidden field', 'department': 'no label', });
lyr_road_2.set('fieldLabels', {'id': 'hidden field', 'name': 'no label', 'distance': 'no label', });
lyr_area_3.set('fieldLabels', {'id': 'hidden field', 'name': 'no label', });
lyr_area_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});