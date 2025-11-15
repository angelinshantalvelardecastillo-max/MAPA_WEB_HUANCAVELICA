var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_huancavelica_1 = new ol.format.GeoJSON();
var features_Departamento_huancavelica_1 = format_Departamento_huancavelica_1.readFeatures(json_Departamento_huancavelica_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_huancavelica_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_huancavelica_1.addFeatures(features_Departamento_huancavelica_1);
var lyr_Departamento_huancavelica_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_huancavelica_1, 
                style: style_Departamento_huancavelica_1,
                popuplayertitle: 'Departamento_huancavelica',
                interactive: true,
                title: '<img src="styles/legend/Departamento_huancavelica_1.png" /> Departamento_huancavelica'
            });
var format_Provincias_huancavelica_2 = new ol.format.GeoJSON();
var features_Provincias_huancavelica_2 = format_Provincias_huancavelica_2.readFeatures(json_Provincias_huancavelica_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincias_huancavelica_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincias_huancavelica_2.addFeatures(features_Provincias_huancavelica_2);
var lyr_Provincias_huancavelica_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincias_huancavelica_2, 
                style: style_Provincias_huancavelica_2,
                popuplayertitle: 'Provincias_huancavelica',
                interactive: true,
    title: 'Provincias_huancavelica<br />\
    <img src="styles/legend/Provincias_huancavelica_2_0.png" /> TAYACAJA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_1.png" /> HUAYTARA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_2.png" /> HUANCAVELICA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_3.png" /> CHURCAMPA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_4.png" /> CASTROVIRREYNA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_5.png" /> ANGARAES<br />\
    <img src="styles/legend/Provincias_huancavelica_2_6.png" /> ACOBAMBA<br />\
    <img src="styles/legend/Provincias_huancavelica_2_7.png" /> <br />' });
var format_listado_iiee_huancavelicaxlslistado_iiee_3 = new ol.format.GeoJSON();
var features_listado_iiee_huancavelicaxlslistado_iiee_3 = format_listado_iiee_huancavelicaxlslistado_iiee_3.readFeatures(json_listado_iiee_huancavelicaxlslistado_iiee_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_huancavelicaxlslistado_iiee_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_huancavelicaxlslistado_iiee_3.addFeatures(features_listado_iiee_huancavelicaxlslistado_iiee_3);
var lyr_listado_iiee_huancavelicaxlslistado_iiee_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_huancavelicaxlslistado_iiee_3, 
                style: style_listado_iiee_huancavelicaxlslistado_iiee_3,
                popuplayertitle: 'listado_iiee_huancavelicaxlslistado_iiee',
                interactive: true,
    title: 'listado_iiee_huancavelicaxlslistado_iiee<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_5.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_6.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_7.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_8.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_9.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_10.png" /> Primaria<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_11.png" /> Secundaria<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_12.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_13.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_14.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/listado_iiee_huancavelicaxlslistado_iiee_3_15.png" /> <br />' });
var format_Rios_Quebradas_4 = new ol.format.GeoJSON();
var features_Rios_Quebradas_4 = format_Rios_Quebradas_4.readFeatures(json_Rios_Quebradas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rios_Quebradas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rios_Quebradas_4.addFeatures(features_Rios_Quebradas_4);
var lyr_Rios_Quebradas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rios_Quebradas_4, 
                style: style_Rios_Quebradas_4,
                popuplayertitle: 'Rios_Quebradas',
                interactive: true,
    title: 'Rios_Quebradas<br />\
    <img src="styles/legend/Rios_Quebradas_4_0.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/Rios_Quebradas_4_1.png" /> Quebrada Seca<br />\
    <img src="styles/legend/Rios_Quebradas_4_2.png" /> Río Principal<br />\
    <img src="styles/legend/Rios_Quebradas_4_3.png" /> Río Seco<br />\
    <img src="styles/legend/Rios_Quebradas_4_4.png" /> Río Secundario<br />\
    <img src="styles/legend/Rios_Quebradas_4_5.png" /> <br />' });
var format_RVD_eje_5 = new ol.format.GeoJSON();
var features_RVD_eje_5 = format_RVD_eje_5.readFeatures(json_RVD_eje_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RVD_eje_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RVD_eje_5.addFeatures(features_RVD_eje_5);
var lyr_RVD_eje_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RVD_eje_5, 
                style: style_RVD_eje_5,
                popuplayertitle: 'RVD_eje',
                interactive: true,
    title: 'RVD_eje<br />\
    <img src="styles/legend/RVD_eje_5_0.png" /> Afirmado<br />\
    <img src="styles/legend/RVD_eje_5_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/RVD_eje_5_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/RVD_eje_5_3.png" /> Sin Afirmar<br />\
    <img src="styles/legend/RVD_eje_5_4.png" /> Trocha Carrozable<br />\
    <img src="styles/legend/RVD_eje_5_5.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_huancavelica_1.setVisible(false);lyr_Provincias_huancavelica_2.setVisible(true);lyr_listado_iiee_huancavelicaxlslistado_iiee_3.setVisible(true);lyr_Rios_Quebradas_4.setVisible(true);lyr_RVD_eje_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_huancavelica_1,lyr_Provincias_huancavelica_2,lyr_listado_iiee_huancavelicaxlslistado_iiee_3,lyr_Rios_Quebradas_4,lyr_RVD_eje_5];
lyr_Departamento_huancavelica_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'Nombre del departamento', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_Provincias_huancavelica_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'Videos': 'Videos', 'Wikipedia': 'Wikipedia', 'Imagen_esc': 'Imagen_esc', 'URL_INEI': 'URL_INEI', });
lyr_listado_iiee_huancavelicaxlslistado_iiee_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Rios_Quebradas_4.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_RVD_eje_5.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_Departamento_huancavelica_1.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_Provincias_huancavelica_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'Videos': 'TextEdit', 'Wikipedia': 'TextEdit', 'Imagen_esc': 'TextEdit', 'URL_INEI': 'TextEdit', });
lyr_listado_iiee_huancavelicaxlslistado_iiee_3.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_Rios_Quebradas_4.set('fieldImages', {'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_RVD_eje_5.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_Departamento_huancavelica_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_Provincias_huancavelica_2.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', 'Videos': 'header label - always visible', 'Wikipedia': 'header label - always visible', 'Imagen_esc': 'header label - always visible', 'URL_INEI': 'header label - always visible', });
lyr_listado_iiee_huancavelicaxlslistado_iiee_3.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'header label - always visible', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_Rios_Quebradas_4.set('fieldLabels', {'Rasgo_Prin': 'header label - always visible', 'Rasgo_Secu': 'header label - always visible', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_RVD_eje_5.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'header label - always visible', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_RVD_eje_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});