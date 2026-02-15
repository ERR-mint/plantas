// @ts-nocheck

let plantasDatabase = []; // Se llenará con el JSON
let productosCombinados = []; // Puedes agregarlos al JSON después o dejarlos aquí

async function cargarBaseDeDatos() {
    try {
        // 1. Pedir el archivo
        const respuesta = await fetch('datos/db_plantas.json');
        const datos = await respuesta.json();
        
        // 2. Asignar los datos a nuestras variables
        plantasDatabase = datos.plantasDatabase;
        
        console.log("✅ Base de datos cargada: " + plantasDatabase.length + " plantas.");
        
        // 3. (Opcional) Si tienes un contador en la web, actualízalo aquí
        // document.getElementById('totalPlantas').innerText = plantasDatabase.length;

    } catch (error) {
        console.error("❌ Error al cargar db_plantas.json:", error);
        alert("No se pudo cargar la base de datos de plantas.");
    }
}

// Ejecutar la carga en cuanto abra la página
window.onload = cargarBaseDeDatos;

function buscarPlantas() {
    const searchInput = document.getElementById('searchInput');
    const termino = searchInput.value.toLowerCase().trim();
    const resultados = document.getElementById('resultados');
    
    if (!termino) {
        resultados.innerHTML = '<p class="error">⚠️ Por favor, escribe un síntoma o enfermedad</p>';
        resultados.style.display = 'block';
        return;
    }

    // 1. ESCANEO DIRECTO en la base de datos con protecciones
    const plantasEncontradas = plantasDatabase.filter(planta => {
    // Convertimos el término a minúsculas una sola vez por eficiencia
    const t = termino.toLowerCase();

    // Validamos cada campo: si no existe, usamos un valor vacío para que no rompa
    const tieneUso = planta.usos && Array.isArray(planta.usos) ? 
                     planta.usos.some(uso => uso.toLowerCase().includes(t)) : false;
    
    const tieneNombre = (planta.nombre || "").toLowerCase().includes(t);
    const tieneCientifico = (planta.cientifico || "").toLowerCase().includes(t);

    return tieneUso || tieneNombre || tieneCientifico;
    });

    if (plantasEncontradas.length === 0) {
        resultados.innerHTML = `
            <div class="no-result">
                <h3>🔍 Sin coincidencias</h3>
                <p>No encontramos plantas para "<strong>${termino}</strong>".</p>
            </div>`;
        resultados.style.display = 'block';
        return;
    }

    // 2. FILTRO DE SEGURIDAD
    const plantasRecomendadas = seleccionarPlantasCompatibles(plantasEncontradas);

    // 3. CONSTRUCCIÓN DEL HTML (Iniciamos la variable aquí)
    let html = `
        <div class="condition-header">
            <h3>🌿 Resultados para: "${termino}"</h3>
            <div class="recomendacion-info">
                <p>💡 Se encontraron ${plantasEncontradas.length} plantas en total.</p>
                <p><strong>Mezcla segura recomendada:</strong> ${plantasRecomendadas.length} planta(s).</p>
            </div>
            <button onclick="generarReporteAgrupado('${termino}')" class="report-btn">
                📄 Generar Reporte Completo
            </button>
        </div>
    `;

    // 4. DIBUJAR LAS RECOMENDADAS (Tarjetas con información completa + Otros Usos)
    plantasRecomendadas.forEach(planta => {
        html += `
            <div class="planta-card">
                <div class="planta-header">
                    <h4>${planta.nombre} <em>(${planta.cientifico})</em></h4>
                    <span class="intensidad-badge">${obtenerIntensidad(planta)}</span>
                </div>
                <p><strong>🥣 Preparación:</strong> ${planta.preparacion}</p>
                <p><strong>⚖️ Dosis:</strong> ${planta.dosis}</p>
                <p><strong>🍎 Alimentos:</strong> ${planta.alimentos}</p>
                <p><strong>⚠️ Contraindicaciones:</strong> ${planta.contraindicaciones}</p>
                <p><strong>⏱️ Duración:</strong> ${planta.duracion}</p>
                
                <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid #eee; font-size: 0.85em; color: #555;">
                    <strong>🏷️ Otros usos registrados:</strong> ${planta.usos.join(', ')}
                </div>
            </div>
        `;
    });

    // 5. IDENTIFICAR LAS "OTRAS" (Las que quedaron fuera por seguridad)
    const otrasPlantas = plantasEncontradas.filter(p => 
        !plantasRecomendadas.some(rec => rec.id === p.id)
    );

    if (otrasPlantas.length > 0) {
        html += `
            <div class="no-recomendadas" style="margin-top: 25px; border-top: 2px solid #e0e0e0; padding-top: 15px;">
                <h4 style="color: #555;">📋 Otras Plantas para "${termino}"</h4>
                <p style="font-size: 0.85em; color: #777; margin-bottom: 10px;">
                    <em>Estas opciones no se incluyeron en la mezcla anterior por precaución o límite de combinación:</em>
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${otrasPlantas.map(p => `
                        <span class="intensidad-badge" 
                            onclick="verDetalleIndividual(${p.id})" 
                            style="background: #f0f0f0; color: #444; border: 1px solid #ccc; cursor: pointer; transition: 0.3s;"
                            onmouseover="this.style.background='#e0e0e0'"
                            onmouseout="this.style.background='#f0f0f0'">
                            ${p.nombre} (${obtenerIntensidad(p)}) 🔍
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // 6. INYECTAR EN EL HTML
    resultados.innerHTML = html;
    resultados.style.display = 'block';
}

function seleccionarPlantasCompatibles(plantas) {
    if (plantas.length === 0) return [];
    
    // Clasificación por intensidad
    const suaves = plantas.filter(p => p.intensidad === 'suave');
    const moderadas = plantas.filter(p => p.intensidad === 'moderado');
    const fuertes = plantas.filter(p => p.intensidad === 'fuerte');
    
    let recomendadas = [];

    // CASO 1: Si hay plantas suaves (Tratamiento base seguro)
    if (suaves.length > 0) {
        recomendadas.push(suaves[0]); // Primera suave
        if (suaves.length > 1) {
            recomendadas.push(suaves[1]); // Segunda suave
        }
        
        // Añadimos máximo UNA moderada para potenciar, si existe
        if (moderadas.length > 0) {
            recomendadas.push(moderadas[0]);
        }
    } 
    // CASO 2: Si NO hay suaves, solo permitimos UNA planta para evitar riesgos
    else {
        if (moderadas.length > 0) {
            recomendadas.push(moderadas[0]); // Solo una moderada
        } else if (fuertes.length > 0) {
            recomendadas.push(fuertes[0]); // O solo una fuerte si es lo único que hay
        }
    }

    // Nota: Las plantas fuertes NO se mezclan automáticamente en la recomendación principal
    // se quedan en la lista de "Alternativas" que ya tienes en tu función buscarPlantas()
    
    return recomendadas;
}

function obtenerIntensidad(planta) {
    // Si la planta ya tiene el texto, lo devolvemos con la primera letra en mayúscula
    if (planta.intensidad) {
        return planta.intensidad.charAt(0).toUpperCase() + planta.intensidad.slice(1);
    }
    return 'Variable';
}

function verDetalleIndividual(idPlanta) {
    const planta = plantasDatabase.find(p => p.id === idPlanta);
    const resultados = document.getElementById('resultados');
    
    if (!planta) return;

    // Asegúrate de que los campos en verDetalleIndividual sigan el mismo orden:
    let html = `
        <div class="planta-card" style="border-left: 5px solid #4a7c3a;">
            <div class="planta-header">
                <h4>${planta.nombre} <em>(${planta.cientifico})</em></h4>
                <span class="intensidad-badge">${obtenerIntensidad(planta)}</span>
            </div>
            <p><strong>🥣 Preparación:</strong> ${planta.preparacion}</p>
            <p><strong>⚖️ Dosis:</strong> ${planta.dosis}</p>
            <p><strong>🍎 Alimentos:</strong> ${planta.alimentos}</p>
            <p><strong>⚠️ Contraindicaciones:</strong> ${planta.contraindicaciones}</p>
            <p><strong>⏱️ Duración:</strong> ${planta.duracion}</p>
            <hr>
            <p style="font-size: 0.9em; color: #666;"><strong>🏷️ Otros usos:</strong> ${planta.usos.join(', ')}</p>
        </div>
        `;

    resultados.innerHTML = html;
    window.scrollTo(0,0); // Sube la pantalla para ver el detalle
}

function generarReporteAgrupado(termino) {
    const plantasParaReporte = plantasDatabase.filter(planta => 
        planta.usos.some(uso => uso.toLowerCase().includes(termino.toLowerCase())) ||
        planta.nombre.toLowerCase().includes(termino.toLowerCase())
    );

    if (plantasParaReporte.length === 0) return;

    const fecha = new Date().toLocaleDateString('es-ES', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    });

    const ventanaReporte = window.open('', '_blank');
    
    let contenido = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Reporte - ${termino}</title>
        <style>
            @page { size: landscape; margin: 1cm; } /* Orientación horizontal para más espacio */
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; margin: 0; padding: 20px; font-size: 10pt; }
            .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #4a7c3a; padding-bottom: 10px; }
            h1 { color: #4a7c3a; margin: 0; font-size: 18pt; }
            
            table { width: 100%; border-collapse: collapse; margin-top: 10px; table-layout: fixed; }
            th { background-color: #4a7c3a; color: white; text-align: left; padding: 8px; font-size: 9pt; text-transform: uppercase; }
            td { border: 1px solid #ddd; padding: 8px; vertical-align: top; word-wrap: break-word; line-height: 1.3; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            
            .nombre-cientifico { font-style: italic; color: #666; font-size: 9pt; display: block; }
            .intensidad-tag { font-size: 8pt; font-weight: bold; border: 1px solid #ccc; padding: 1px 4px; border-radius: 3px; background: #eee; }
            
            .footer { margin-top: 20px; text-align: center; font-size: 8pt; color: #888; }
            @media print { .no-print { display: none; } }
        </style>
    </head>
    <body>
        <div class="no-print" style="text-align: right; margin-bottom: 15px;">
            <button onclick="window.print()" style="padding: 8px 15px; cursor: pointer; background: #4a7c3a; color: white; border: none; border-radius: 3px;">🖨️ Imprimir Documento</button>
        </div>

        <div class="header">
            <h1>Vademécum Herbolario: ${termino.toUpperCase()}</h1>
            <p>Generado el ${fecha} | Total de plantas encontradas: ${plantasParaReporte.length}</p>
        </div>

        <table>
            <thead>
                <tr>
                    <th style="width: 15%;">Planta</th>
                    <th style="width: 20%;">Preparación y Dosis</th>
                    <th style="width: 15%;">Alimentos</th>
                    <th style="width: 25%;">Contraindicaciones</th>
                    <th style="width: 10%;">Duración</th>
                    <th style="width: 15%;">Otros Usos</th>
                </tr>
            </thead>
            <tbody>
    `;

    plantasParaReporte.forEach(planta => {
        contenido += `
            <tr>
                <td>
                    <strong>${planta.nombre}</strong>
                    <span class="nombre-cientifico">${planta.cientifico}</span>
                    <span class="intensidad-tag">${obtenerIntensidad(planta)}</span>
                </td>
                <td>
                    <strong>Prep:</strong> ${planta.preparacion}<br>
                    <strong>Dosis:</strong> ${planta.dosis}
                </td>
                <td>${planta.alimentos}</td>
                <td style="color: #851414;">${planta.contraindicaciones}</td>
                <td>${planta.duracion}</td>
                <td style="font-size: 9pt; color: #555;">${planta.usos.join(', ')}</td>
            </tr>
        `;
    });

    contenido += `
            </tbody>
        </table>

        <div class="footer">
            <p><strong>Aviso Legal:</strong> La información contenida en este reporte es de carácter informativo. El uso de plantas medicinales debe ser supervisado por un profesional capacitado. No sustituye el diagnóstico médico.</p>
        </div>
    </body>
    </html>
    `;

    ventanaReporte.document.write(contenido);
    ventanaReporte.document.close();
}
// Permitir búsqueda con Enter
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarPlantas();
    }
});