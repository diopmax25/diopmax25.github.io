ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32628").setExtent([160135.171609, 1349196.311511, 1020463.171609, 1857181.323719]);
var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GRAY_1 = new ol.layer.Tile({
            'title': 'GRAY',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://basemap.at/">Data source: <a href="https://www.basemap.at/">www.basemap.at</a></a>',
                url: 'https://mapsneu.wien.gv.at/basemap/bmapgrau/normal/google3857/{z}/{y}/{x}.png'
            })
        });
var format_Lim_Rgion_2 = new ol.format.GeoJSON();
var features_Lim_Rgion_2 = format_Lim_Rgion_2.readFeatures(json_Lim_Rgion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Lim_Rgion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lim_Rgion_2.addFeatures(features_Lim_Rgion_2);
var lyr_Lim_Rgion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lim_Rgion_2, 
                style: style_Lim_Rgion_2,
                popuplayertitle: 'Lim_Région',
                interactive: false,
                title: '<img src="styles/legend/Lim_Rgion_2.png" /> Lim_Région'
            });
var format_Limite_Regions_PUMA_UTM_3 = new ol.format.GeoJSON();
var features_Limite_Regions_PUMA_UTM_3 = format_Limite_Regions_PUMA_UTM_3.readFeatures(json_Limite_Regions_PUMA_UTM_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Limite_Regions_PUMA_UTM_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limite_Regions_PUMA_UTM_3.addFeatures(features_Limite_Regions_PUMA_UTM_3);
var lyr_Limite_Regions_PUMA_UTM_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limite_Regions_PUMA_UTM_3, 
                style: style_Limite_Regions_PUMA_UTM_3,
                popuplayertitle: 'Limite_Regions_PUMA_UTM',
                interactive: false,
    title: 'Limite_Regions_PUMA_UTM<br />\
    <img src="styles/legend/Limite_Regions_PUMA_UTM_3_0.png" /> FATICK,KAFFRINE,KAOLACK<br />\
    <img src="styles/legend/Limite_Regions_PUMA_UTM_3_1.png" /> KEDOUGOU,TAMBACOUNDA<br />\
    <img src="styles/legend/Limite_Regions_PUMA_UTM_3_2.png" /> MATAM<br />\
    <img src="styles/legend/Limite_Regions_PUMA_UTM_3_3.png" /> SAINT LOUIS<br />\
    <img src="styles/legend/Limite_Regions_PUMA_UTM_3_4.png" /> ZIGUINCHOR,SEDHIOU,KOLDA<br />' });
var format_Commune_PUMAVF_4 = new ol.format.GeoJSON();
var features_Commune_PUMAVF_4 = format_Commune_PUMAVF_4.readFeatures(json_Commune_PUMAVF_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Commune_PUMAVF_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commune_PUMAVF_4.addFeatures(features_Commune_PUMAVF_4);
var lyr_Commune_PUMAVF_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commune_PUMAVF_4, 
                style: style_Commune_PUMAVF_4,
                popuplayertitle: 'Commune_PUMAVF',
                interactive: true,
                title: '<img src="styles/legend/Commune_PUMAVF_4.png" /> Commune_PUMAVF'
            });
var format_Limite_Dept_5 = new ol.format.GeoJSON();
var features_Limite_Dept_5 = format_Limite_Dept_5.readFeatures(json_Limite_Dept_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Limite_Dept_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limite_Dept_5.addFeatures(features_Limite_Dept_5);
var lyr_Limite_Dept_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limite_Dept_5, 
                style: style_Limite_Dept_5,
                popuplayertitle: 'Limite_Dept',
                interactive: false,
                title: '<img src="styles/legend/Limite_Dept_5.png" /> Limite_Dept'
            });
var format_frontire_6 = new ol.format.GeoJSON();
var features_frontire_6 = format_frontire_6.readFeatures(json_frontire_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_frontire_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_frontire_6.addFeatures(features_frontire_6);
var lyr_frontire_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_frontire_6, 
                style: style_frontire_6,
                popuplayertitle: 'frontière',
                interactive: false,
                title: '<img src="styles/legend/frontire_6.png" /> frontière'
            });
var format_Cheflieu_communePUMA_7 = new ol.format.GeoJSON();
var features_Cheflieu_communePUMA_7 = format_Cheflieu_communePUMA_7.readFeatures(json_Cheflieu_communePUMA_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Cheflieu_communePUMA_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cheflieu_communePUMA_7.addFeatures(features_Cheflieu_communePUMA_7);
var lyr_Cheflieu_communePUMA_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cheflieu_communePUMA_7, 
                style: style_Cheflieu_communePUMA_7,
                popuplayertitle: 'Chef-lieu_commune PUMA',
                interactive: true,
                title: '<img src="styles/legend/Cheflieu_communePUMA_7.png" /> Chef-lieu_commune PUMA'
            });
var format_Chef_lieu_region_8 = new ol.format.GeoJSON();
var features_Chef_lieu_region_8 = format_Chef_lieu_region_8.readFeatures(json_Chef_lieu_region_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Chef_lieu_region_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Chef_lieu_region_8.addFeatures(features_Chef_lieu_region_8);
var lyr_Chef_lieu_region_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Chef_lieu_region_8, 
                style: style_Chef_lieu_region_8,
                popuplayertitle: 'Chef_lieu_region',
                interactive: true,
    title: 'Chef_lieu_region<br />\
    <img src="styles/legend/Chef_lieu_region_8_0.png" /> DAKAR,DIOURBEL,LOUGA,THIES<br />\
    <img src="styles/legend/Chef_lieu_region_8_1.png" /> FATICK,KAFFRINE,KAOLACK,KEDOUGOU,KOLDA,MATAM,SAINT- LOUIS,SEDHIOU,TAMBACOUNDA,ZIGUINCHOR<br />' });
var format_Chef_lieu_Departement_9 = new ol.format.GeoJSON();
var features_Chef_lieu_Departement_9 = format_Chef_lieu_Departement_9.readFeatures(json_Chef_lieu_Departement_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32628'});
var jsonSource_Chef_lieu_Departement_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Chef_lieu_Departement_9.addFeatures(features_Chef_lieu_Departement_9);
var lyr_Chef_lieu_Departement_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Chef_lieu_Departement_9, 
                style: style_Chef_lieu_Departement_9,
                popuplayertitle: 'Chef_lieu_Departement',
                interactive: true,
                title: '<img src="styles/legend/Chef_lieu_Departement_9.png" /> Chef_lieu_Departement'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_GRAY_1.setVisible(true);lyr_Lim_Rgion_2.setVisible(true);lyr_Limite_Regions_PUMA_UTM_3.setVisible(true);lyr_Commune_PUMAVF_4.setVisible(true);lyr_Limite_Dept_5.setVisible(true);lyr_frontire_6.setVisible(true);lyr_Cheflieu_communePUMA_7.setVisible(true);lyr_Chef_lieu_region_8.setVisible(true);lyr_Chef_lieu_Departement_9.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_GRAY_1,lyr_Lim_Rgion_2,lyr_Limite_Regions_PUMA_UTM_3,lyr_Commune_PUMAVF_4,lyr_Limite_Dept_5,lyr_frontire_6,lyr_Cheflieu_communePUMA_7,lyr_Chef_lieu_region_8,lyr_Chef_lieu_Departement_9];
lyr_Lim_Rgion_2.set('fieldAliases', {'CODE': 'CODE', 'NOM': 'NOM', 'THEME': 'THEME', 'PAYS': 'PAYS', 'IDUU': 'IDUU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Limite_Regions_PUMA_UTM_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOM': 'NOM', 'AREA': 'AREA', 'PERIMETRE': 'PERIMETRE', 'X_coord': 'X_coord', 'Y_coord': 'Y_coord', 'long_': 'long_', 'lat': 'lat', 'Shape_Leng': 'Shape_Leng', 'Bultins_nu': 'Bultins_nu', 'Wade_et_Ma': 'Wade_et_Ma', 'Macky': 'Macky', 'Bultins__1': 'Bultins__1', 'Densité_p': 'Densité_p', 'Object_ID': 'Object_ID', 'Region': 'Region', 'Nbr_Amb': 'Nbr_Amb', 'Superficie': 'Superficie', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Commune_PUMAVF_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'NOMCR': 'NOMCR', 'NOMREG': 'NOMREG', 'NOMDEP': 'NOMDEP', 'layer': 'layer', 'Superficie': 'Superficie', });
lyr_Limite_Dept_5.set('fieldAliases', {'CODE': 'CODE', 'NOM': 'NOM', 'THEME': 'THEME', 'PAYS': 'PAYS', 'IDUU': 'IDUU', 'SUM_SUPERF': 'SUM_SUPERF', 'Shape_Leng': 'Shape_Leng', });
lyr_frontire_6.set('fieldAliases', {'IDENTIFI': 'IDENTIFI', 'TYPE': 'TYPE', 'SOUSTYP': 'SOUSTYP', 'X': 'X', 'Y': 'Y', 'X1': 'X1', 'Y1': 'Y1', 'LONGUEUR': 'LONGUEUR', 'SURFACE': 'SURFACE', 'ANGLE': 'ANGLE', 'DISTANCE': 'DISTANCE', 'NOM': 'NOM', });
lyr_Cheflieu_communePUMA_7.set('fieldAliases', {'REGION': 'REGION', 'DEPARTEMEN': 'DEPARTEMEN', 'COMMUNE': 'COMMUNE', 'SOUS_TYPE': 'SOUS_TYPE', 'COORD_X': 'COORD_X', 'COORD_Y': 'COORD_Y', 'Aera': 'Aera', 'NOM_COMMUN': 'NOM_COMMUN', });
lyr_Chef_lieu_region_8.set('fieldAliases', {'TYPE': 'TYPE', 'NOM': 'NOM', 'COORD_X': 'COORD_X', 'COORD_Y': 'COORD_Y', 'Nom_Min': 'Nom_Min', });
lyr_Chef_lieu_Departement_9.set('fieldAliases', {'SOUSTYP': 'SOUSTYP', 'X': 'X', 'Y': 'Y', 'Nom_Depart': 'Nom_Depart', 'Nom': 'Nom', });
lyr_Lim_Rgion_2.set('fieldImages', {'CODE': 'TextEdit', 'NOM': 'TextEdit', 'THEME': 'TextEdit', 'PAYS': 'TextEdit', 'IDUU': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Limite_Regions_PUMA_UTM_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NOM': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETRE': 'TextEdit', 'X_coord': 'TextEdit', 'Y_coord': 'TextEdit', 'long_': 'TextEdit', 'lat': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Bultins_nu': 'TextEdit', 'Wade_et_Ma': 'TextEdit', 'Macky': 'TextEdit', 'Bultins__1': 'Range', 'Densité_p': 'TextEdit', 'Object_ID': 'TextEdit', 'Region': 'TextEdit', 'Nbr_Amb': 'TextEdit', 'Superficie': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Commune_PUMAVF_4.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'NOMCR': 'TextEdit', 'NOMREG': 'TextEdit', 'NOMDEP': 'TextEdit', 'layer': 'TextEdit', 'Superficie': 'TextEdit', });
lyr_Limite_Dept_5.set('fieldImages', {'CODE': 'TextEdit', 'NOM': 'TextEdit', 'THEME': 'TextEdit', 'PAYS': 'TextEdit', 'IDUU': 'TextEdit', 'SUM_SUPERF': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_frontire_6.set('fieldImages', {'IDENTIFI': 'TextEdit', 'TYPE': 'TextEdit', 'SOUSTYP': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'X1': 'TextEdit', 'Y1': 'TextEdit', 'LONGUEUR': 'TextEdit', 'SURFACE': 'TextEdit', 'ANGLE': 'TextEdit', 'DISTANCE': 'TextEdit', 'NOM': 'TextEdit', });
lyr_Cheflieu_communePUMA_7.set('fieldImages', {'REGION': 'TextEdit', 'DEPARTEMEN': 'TextEdit', 'COMMUNE': 'TextEdit', 'SOUS_TYPE': 'TextEdit', 'COORD_X': 'TextEdit', 'COORD_Y': 'TextEdit', 'Aera': 'TextEdit', 'NOM_COMMUN': 'TextEdit', });
lyr_Chef_lieu_region_8.set('fieldImages', {'TYPE': 'TextEdit', 'NOM': 'TextEdit', 'COORD_X': 'TextEdit', 'COORD_Y': 'TextEdit', 'Nom_Min': 'TextEdit', });
lyr_Chef_lieu_Departement_9.set('fieldImages', {'SOUSTYP': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Nom_Depart': 'TextEdit', 'Nom': 'TextEdit', });
lyr_Lim_Rgion_2.set('fieldLabels', {'CODE': 'no label', 'NOM': 'no label', 'THEME': 'no label', 'PAYS': 'no label', 'IDUU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Limite_Regions_PUMA_UTM_3.set('fieldLabels', {'OBJECTID': 'no label', 'NOM': 'no label', 'AREA': 'no label', 'PERIMETRE': 'no label', 'X_coord': 'no label', 'Y_coord': 'no label', 'long_': 'no label', 'lat': 'no label', 'Shape_Leng': 'no label', 'Bultins_nu': 'no label', 'Wade_et_Ma': 'no label', 'Macky': 'no label', 'Bultins__1': 'no label', 'Densité_p': 'no label', 'Object_ID': 'no label', 'Region': 'no label', 'Nbr_Amb': 'no label', 'Superficie': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Commune_PUMAVF_4.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'NOMCR': 'inline label - visible with data', 'NOMREG': 'inline label - visible with data', 'NOMDEP': 'inline label - visible with data', 'layer': 'hidden field', 'Superficie': 'no label', });
lyr_Limite_Dept_5.set('fieldLabels', {'CODE': 'hidden field', 'NOM': 'inline label - always visible', 'THEME': 'no label', 'PAYS': 'inline label - visible with data', 'IDUU': 'hidden field', 'SUM_SUPERF': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr_frontire_6.set('fieldLabels', {'IDENTIFI': 'no label', 'TYPE': 'no label', 'SOUSTYP': 'no label', 'X': 'no label', 'Y': 'no label', 'X1': 'no label', 'Y1': 'no label', 'LONGUEUR': 'no label', 'SURFACE': 'no label', 'ANGLE': 'no label', 'DISTANCE': 'no label', 'NOM': 'no label', });
lyr_Cheflieu_communePUMA_7.set('fieldLabels', {'REGION': 'no label', 'DEPARTEMEN': 'no label', 'COMMUNE': 'no label', 'SOUS_TYPE': 'no label', 'COORD_X': 'hidden field', 'COORD_Y': 'hidden field', 'Aera': 'no label', 'NOM_COMMUN': 'hidden field', });
lyr_Chef_lieu_region_8.set('fieldLabels', {'TYPE': 'no label', 'NOM': 'no label', 'COORD_X': 'hidden field', 'COORD_Y': 'hidden field', 'Nom_Min': 'no label', });
lyr_Chef_lieu_Departement_9.set('fieldLabels', {'SOUSTYP': 'no label', 'X': 'no label', 'Y': 'no label', 'Nom_Depart': 'no label', 'Nom': 'no label', });
lyr_Chef_lieu_Departement_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});