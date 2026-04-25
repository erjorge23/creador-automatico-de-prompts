# Decision Pilot IA

## Objetivo
El objetivo de **Decision Pilot IA** es estructurar decisiones complejas sobre la adopción de Inteligencia Artificial en procesos de negocio, obligando a los equipos a formular adecuadamente el contexto, los datos y las restricciones antes de solicitar recomendaciones a un LLM.

## Qué problema resuelve
Al enfrentarse a proyectos de automatización con IA, los equipos suelen pedir a los LLMs respuestas superficiales sin considerar riesgos, equidad, costes y la frontera entre automatización y supervisión humana. Esta miniaplicación resuelve este problema forzando la generación de *prompts* estructurados que exigen razonamiento profundo, alternativas, KPIs y una decisión explícita (GO/NO-GO).

## Casos incluidos
1. **Admisión y becas universitarias**: Evalúa el riesgo de sesgo al automatizar prevalidaciones.
2. **Tickets internos de soporte TI**: Separa tickets estándar de incidentes críticos y SLAs.
3. **Devoluciones y fraude en e-commerce**: Equilibra la experiencia del cliente con la detección de fraude.
4. **Asistente interno de documentación corporativa**: Compara arquitecturas, costes y privacidad (SaaS vs Privado).

## Estructura de archivos
- `index.html`: Interfaz web (formulario, selector y visor de prompt).
- `style.css`: Estilos visuales minimalistas y responsivos.
- `app.js`: Lógica de interacción, carga de datos y eventos de la interfaz.
- `prompts.js`: Motor que combina el contexto con el prompt maestro.
- `data/ejemplos.json`: Casos prácticos precargados para facilitar el uso.
- `README.md`: Documentación del proyecto.

## Instrucciones de uso
1. Abre el archivo `index.html` en un navegador web.
2. Selecciona uno de los 4 casos predefinidos en el menú desplegable (o deja en blanco para un caso personalizado).
3. Revisa o completa los campos de *Contexto*, *Decisión*, *Datos* y *Restricciones*.
4. Haz clic en **"Generar Prompt Estructurado"**.
5. Copia el prompt generado usando el botón inferior y pégalo en una IA (ChatGPT, Claude, etc.) para analizar el caso.

## Cómo desplegarlo en GitHub Pages
1. Sube todos los archivos de este proyecto a un repositorio en GitHub.
2. Ve a la pestaña **Settings** (Configuración) de tu repositorio.
3. En el menú lateral, selecciona **Pages**.
4. En la sección "Build and deployment", selecciona la rama `main` (o `master`) y la carpeta `/(root)`.
5. Guarda los cambios. En unos minutos, GitHub te proporcionará una URL pública para acceder a la aplicación.

## Limitaciones del proyecto
- La aplicación **no conecta directamente** con ninguna API de inteligencia artificial. Actúa únicamente como un generador de texto (prompts).
- Los datos precargados son ejemplos pedagógicos, no extraídos de casos reales absolutos.
- La validación de los campos es básica y depende de que el usuario introduzca datos coherentes.

## Autores
- Jorge / Equipo de Laboratorio de Diseño de Sistemas de Información
