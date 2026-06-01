var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Local_1 = new ol.format.GeoJSON();
var features_Local_1 = format_Local_1.readFeatures(json_Local_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Local_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Local_1.addFeatures(features_Local_1);
var lyr_Local_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Local_1, 
                style: style_Local_1,
                popuplayertitle: 'Local',
                interactive: true,
                title: '<img src="styles/legend/Local_1.png" /> Local'
            });
var format_Arterial_Collector_2 = new ol.format.GeoJSON();
var features_Arterial_Collector_2 = format_Arterial_Collector_2.readFeatures(json_Arterial_Collector_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Arterial_Collector_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Arterial_Collector_2.addFeatures(features_Arterial_Collector_2);
var lyr_Arterial_Collector_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Arterial_Collector_2, 
                style: style_Arterial_Collector_2,
                popuplayertitle: 'Arterial_Collector',
                interactive: true,
                title: '<img src="styles/legend/Arterial_Collector_2.png" /> Arterial_Collector'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Local_1.setVisible(true);lyr_Arterial_Collector_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Local_1,lyr_Arterial_Collector_2];
lyr_Local_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'RM_SECTION': 'RM_SECTION', 'STREET': 'STREET', 'FROM_': 'FROM_', 'TO': 'TO', 'FUNC__CLAS': 'FUNC__CLAS', 'Lanes': 'Lanes', 'Pavement_Q': 'Pavement_Q', 'Condition_': 'Condition_', 'LANE_KM': 'LANE_KM', 'Ward_multi': 'Ward_multi', 'Rehab_Cost': 'Rehab_Cost', 'Rehab_Trea': 'Rehab_Trea', 'Rehab_Year': 'Rehab_Year', });
lyr_Arterial_Collector_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'RM_SECTI_1': 'RM_SECTI_1', 'STREET': 'STREET', 'FROM_': 'FROM_', 'TO_': 'TO_', 'FUNC__CLAS': 'FUNC__CLAS', 'Lanes': 'Lanes', 'LANE_KM': 'LANE_KM', 'Pavement_Q': 'Pavement_Q', 'Condition_': 'Condition_', 'Ward_multi': 'Ward_multi', 'Rehab_Cost': 'Rehab_Cost', 'Rehab_Trea': 'Rehab_Trea', 'Rehab_Year': 'Rehab_Year', });
lyr_Local_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'RM_SECTION': 'TextEdit', 'STREET': 'TextEdit', 'FROM_': 'TextEdit', 'TO': 'TextEdit', 'FUNC__CLAS': 'TextEdit', 'Lanes': 'TextEdit', 'Pavement_Q': 'TextEdit', 'Condition_': 'TextEdit', 'LANE_KM': 'TextEdit', 'Ward_multi': 'TextEdit', 'Rehab_Cost': 'TextEdit', 'Rehab_Trea': 'TextEdit', 'Rehab_Year': 'TextEdit', });
lyr_Arterial_Collector_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'RM_SECTI_1': 'TextEdit', 'STREET': 'TextEdit', 'FROM_': 'TextEdit', 'TO_': 'TextEdit', 'FUNC__CLAS': 'TextEdit', 'Lanes': 'TextEdit', 'LANE_KM': 'TextEdit', 'Pavement_Q': 'TextEdit', 'Condition_': 'TextEdit', 'Ward_multi': 'TextEdit', 'Rehab_Cost': 'TextEdit', 'Rehab_Trea': 'TextEdit', 'Rehab_Year': 'TextEdit', });
lyr_Local_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'RM_SECTION': 'hidden field', 'STREET': 'inline label - visible with data', 'FROM_': 'inline label - visible with data', 'TO': 'inline label - visible with data', 'FUNC__CLAS': 'no label', 'Lanes': 'hidden field', 'Pavement_Q': 'inline label - visible with data', 'Condition_': 'no label', 'LANE_KM': 'inline label - visible with data', 'Ward_multi': 'hidden field', 'Rehab_Cost': 'inline label - visible with data', 'Rehab_Trea': 'inline label - always visible', 'Rehab_Year': 'inline label - always visible', });
lyr_Arterial_Collector_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'RM_SECTI_1': 'hidden field', 'STREET': 'inline label - visible with data', 'FROM_': 'inline label - visible with data', 'TO_': 'inline label - visible with data', 'FUNC__CLAS': 'no label', 'Lanes': 'hidden field', 'LANE_KM': 'inline label - visible with data', 'Pavement_Q': 'inline label - visible with data', 'Condition_': 'no label', 'Ward_multi': 'hidden field', 'Rehab_Cost': 'inline label - visible with data', 'Rehab_Trea': 'inline label - visible with data', 'Rehab_Year': 'inline label - visible with data', });
lyr_Arterial_Collector_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});