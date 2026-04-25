const PROMPT_MAESTRO = `
Actúa como un experto en Diseño de Sistemas de Información. Tu objetivo es ayudar a estructurar una decisión compleja sobre automatización e inteligencia artificial, evaluando el equilibrio entre eficiencia y control humano.

A continuación, te proporciono los detalles del escenario:
- **Caso**: {nombreCaso}
- **Contexto**: {contexto}
- **Decisión a tomar**: {decision}
- **Datos y Métricas Disponibles**: {datos}
- **Restricciones y Riesgos**: {restricciones}

{variacionEspecifica}

Por favor, analiza la situación y devuelve una recomendación justificada siguiendo EXACTAMENTE esta estructura numerada:

1) Resumen del problema.
2) Decisión real a tomar.
3) Datos faltantes (qué información clave echas en falta para decidir).
4) Tres alternativas de solución (desde la más conservadora hasta la más automatizada).
5) Comparación de alternativas (pros y contras breves).
6) Recomendación razonada.
7) Frontera de automatización: qué parte específica automatizar y cuál dejar bajo control humano.
8) KPIs para medir el éxito de la decisión.
9) Decisión Final: [GO / NO-GO / GO con condiciones].
`;

const VARIACIONES = {
    "1": "Adicionalmente, enfoca tu análisis en el riesgo de sesgo algorítmico y cómo garantizar la equidad en el proceso, diferenciando entre automatizar comprobaciones y automatizar decisiones sensibles.",
    "2": "Adicionalmente, separa claramente el tratamiento de tickets estándar frente a los incidentes críticos, y justifica detalladamente en qué punto la IA solo puede asistir al humano.",
    "3": "Adicionalmente, valora especialmente el equilibrio entre la experiencia del cliente (para no penalizar a los buenos clientes) y el control del fraude, definiendo reglas de negocio claras para excepciones.",
    "4": "Adicionalmente, compara brevemente las implicaciones de usar una arquitectura SaaS/API externa frente a un despliegue privado o híbrido, teniendo en cuenta la privacidad y latencia."
};

/**
 * Función principal para generar el prompt
 */
function generarPromptEstructurado(idCaso, nombreCaso, contexto, decision, datos, restricciones) {
    let variacion = VARIACIONES[idCaso] || "";
    
    let promptFinal = PROMPT_MAESTRO
        .replace('{nombreCaso}', nombreCaso)
        .replace('{contexto}', contexto)
        .replace('{decision}', decision)
        .replace('{datos}', datos)
        .replace('{restricciones}', restricciones)
        .replace('{variacionEspecifica}', variacion);
        
    return promptFinal.trim();
}
