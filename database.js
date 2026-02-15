// BASE DE DATOS COMPLETA DE PLANTAS MEDICINALES
const plantasDatabase = [
    {
        id: 1,
        nombre: "Manzanilla",
        cientifico: "Matricaria chamomilla",
        usos: ["digestión", "ansiedad", "insomnio", "antiinflamatoria"],
        dosis: "Infusión: 1 cucharadita por taza, 3 veces al día",
        preparacion: "Infusión en agua caliente 5-10 min",
        contraindicaciones: "Embarazo, alergias a compuestas",
        alimentos: "Té de manzanilla con miel, evitar comidas pesadas",
        duracion: "2-3 semanas"
    },
    {
        id: 2,
        nombre: "Valeriana",
        cientifico: "Valeriana officinalis",
        usos: ["insomnio", "ansiedad", "estrés", "nerviosismo"],
        dosis: "Tintura: 30 gotas en agua, 2 veces al día",
        preparacion: "Infusión o tintura",
        contraindicaciones: "No mezclar con alcohol, embarazo",
        alimentos: "Alimentos ricos en triptófano (plátano, almendras)",
        duracion: "3-4 semanas máximo"
    },
    {
        id: 3,
        nombre: "Menta",
        cientifico: "Mentha piperita",
        usos: ["digestión", "náuseas", "dolor de cabeza", "congestión"],
        dosis: "Infusión: 1 cucharadita por taza, después de comida",
        preparacion: "Infusión 5-7 minutos",
        contraindicaciones: "Reflujo gastroesofágico severo",
        alimentos: "Comidas ligeras, evitar grasas",
        duracion: "Según necesidad"
    },
    {
        id: 4,
        nombre: "Jengibre",
        cientifico: "Zingiber officinale",
        usos: ["náuseas", "digestión", "antiinflamatorio", "circulación"],
        dosis: "Infusión: 2-3 rodajas frescas por taza, 2-3 veces al día",
        preparacion: "Decocción 10-15 minutos",
        contraindicaciones: "Embarazo (dosis altas), úlceras gastroduodenales",
        alimentos: "Jengibre fresco en comidas, evitar alimentos fríos",
        duracion: "Hasta que desaparezcan síntomas"
    },
    {
        id: 5,
        nombre: "Ajo",
        cientifico: "Allium sativum",
        usos: ["sistema inmunológico", "cardiovascular", "antibiótico natural"],
        dosis: "2-3 dientes crudos al día o tintura: 20 gotas 2 veces al día",
        preparacion: "Crudo o tintura",
        contraindicaciones: "Tratamientos anticoagulantes, gastritis",
        alimentos: "Ajo en comidas, alimentos ricos en vitamina C",
        duracion: "Uso continuo preventivo"
    },
    {
        id: 6,
        nombre: "Tila",
        cientifico: "Tilia spp.",
        usos: ["nerviosismo", "insomnio", "relajante suave"],
        dosis: "Infusión: 1 cucharadita por taza, 2-3 veces al día",
        preparacion: "Infusión 5-7 minutos",
        contraindicaciones: "Hipotensión, uso prolongado",
        alimentos: "Infusión antes de dormir, alimentos relajantes",
        duracion: "2-3 semanas"
    },
    {
        id: 7,
        nombre: "Eucalipto",
        cientifico: "Eucalyptus globulus",
        usos: ["congestión respiratoria", "tos", "antiséptico"],
        dosis: "Inhalación: 3-5 gotas de aceite en agua caliente",
        preparacion: "Vahos o infusión para gargarismos",
        contraindicaciones: "Niños menores de 6 años, asma bronquial",
        alimentos: "Líquidos calientes, miel, evitar lácteos",
        duracion: "5-7 días"
    },
    {
        id: 8,
        nombre: "Diente de León",
        cientifico: "Taraxacum officinale",
        usos: ["diurético", "salud hepática", "digestión"],
        dosis: "Infusión: 1 cucharadita de raíz por taza, 2 veces al día",
        preparacion: "Decocción de raíz 10 minutos",
        contraindicaciones: "Obstrucción de vías biliares, gastritis",
        alimentos: "Alimentos diuréticos (apio, pepino), mucha agua",
        duracion: "3-4 semanas"
    }
];

// CONDICIONES EXPANDIDAS
const condiciones = [
    {
        sintoma: "insomnio",
        plantas: [1, 2, 6], // Manzanilla, Valeriana, Tila
        descripcion: "Problemas para conciliar el sueño o mantenerlo"
    },
    {
        sintoma: "ansiedad",
        plantas: [1, 2, 6], // Manzanilla, Valeriana, Tila
        descripcion: "Nerviosismo, estrés y tensión emocional"
    },
    {
        sintoma: "digestión",
        plantas: [1, 3, 4], // Manzanilla, Menta, Jengibre
        descripcion: "Problemas digestivos, indigestión, acidez"
    },
    {
        sintoma: "náuseas",
        plantas: [3, 4], // Menta, Jengibre
        descripcion: "Malestar estomacal con ganas de vomitar"
    },
    {
        sintoma: "sistema inmunológico",
        plantas: [5], // Ajo
        descripcion: "Fortalecer defensas contra infecciones"
    },
    {
        sintoma: "congestión",
        plantas: [3, 7], // Menta, Eucalipto
        descripcion: "Congestión nasal y respiratoria"
    },
    {
        sintoma: "diurético",
        plantas: [8], // Diente de León
        descripcion: "Retención de líquidos y edema"
    },
    {
        sintoma: "estrés",
        plantas: [1, 2, 6], // Manzanilla, Valeriana, Tila
        descripcion: "Tensión nerviosa y agotamiento mental"
    }
];
// COMPATIBILIDAD ENTRE PLANTAS - NO mezclar estas combinaciones
const combinacionesNoRecomendadas = [
    [2, 6], // Valeriana + Tila (demasiado sedante)
    [1, 2], // Manzanilla + Valeriana (efecto sedante potenciado)
    [2, 8]  // Valeriana + Diente de León (puede reducir efecto)
];

// Grupos por intensidad
const gruposIntensidad = {
    suave: [1, 6, 3],    // Manzanilla, Tila, Menta
    moderado: [2, 4],     // Valeriana, Jengibre  
    fuerte: [5, 7, 8]     // Ajo, Eucalipto, Diente de León
};

// PRODUCTOS COMBINADOS (pre-formulados)
const productosCombinados = [
    {
        id: 1,
        nombre: "Acidur",
        descripcion: "Combina plantas para problemas digestivos y acidez",
        composicion: ["Manzanilla", "Menta", "Jengibre"],
        usos: ["digestión", "acidez", "náuseas", "indigestión"],
        dosis: "1 cápsula 3 veces al día después de comida",
        contraindicaciones: "Embarazo, alergias a componentes",
        duracion: "2-3 semanas",
        precio: "$150 MXN"
    },
    {
        id: 2,
        nombre: "RelaxHerb",
        descripcion: "Fórmula relajante para estrés e insomnio",
        composicion: ["Valeriana", "Tila", "Pasiflora"],
        usos: ["estrés", "insomnio", "ansiedad", "nerviosismo"],
        dosis: "1 cápsula 30 minutos antes de dormir",
        contraindicaciones: "No operar maquinaria, no mezclar con alcohol",
        duracion: "3-4 semanas",
        precio: "$180 MXN"
    },
    {
        id: 3,
        nombre: "InmunoFort",
        descripcion: "Fortalecimiento del sistema inmunológico",
        composicion: ["Ajo", "Eucalipto", "Uña de Gato"],
        usos: ["sistema inmunológico", "gripe", "resfriado", "congestión"],
        dosis: "1 cápsula 2 veces al día",
        contraindicaciones: "Tratamientos anticoagulantes",
        duracion: "1 mes preventivo",
        precio: "$200 MXN"
    }
];