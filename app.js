let casosPrecargados = [];

// 1. Inicialización y carga de datos
document.addEventListener('DOMContentLoaded', () => {
    fetch('data/ejemplos.json')
        .then(response => response.json())
        .then(data => {
            casosPrecargados = data;
        })
        .catch(error => console.error('Error cargando los casos:', error));

    const selector = document.getElementById('case-selector');
    const btnGenerate = document.getElementById('btn-generate');
    const btnCopy = document.getElementById('btn-copy');

    // 2. Escuchar cambios en el selector para cargar datos precargados
    selector.addEventListener('change', (e) => {
        const idCaso = e.target.value;
        const caso = casosPrecargados.find(c => c.id === idCaso);
        
        if (caso) {
            document.getElementById('contexto').value = caso.contexto;
            document.getElementById('decision').value = caso.decision;
            document.getElementById('datos').value = caso.datos;
            document.getElementById('restricciones').value = caso.restricciones;
            document.getElementById('prompt-output').value = '';
            document.getElementById('btn-copy').disabled = true;
            document.getElementById('error-message').classList.add('hidden');
        } else {
            // Limpiar campos si no hay caso seleccionado
            document.getElementById('contexto').value = '';
            document.getElementById('decision').value = '';
            document.getElementById('datos').value = '';
            document.getElementById('restricciones').value = '';
        }
    });

    // 3. Validar entradas y generar prompt
    btnGenerate.addEventListener('click', () => {
        const idCaso = document.getElementById('case-selector').value;
        const contexto = document.getElementById('contexto').value.trim();
        const decision = document.getElementById('decision').value.trim();
        const datos = document.getElementById('datos').value.trim();
        const restricciones = document.getElementById('restricciones').value.trim();
        const errorMsg = document.getElementById('error-message');

        // Validar campos esenciales
        if (!idCaso || !contexto || !decision || !datos || !restricciones) {
            errorMsg.classList.remove('hidden');
            return;
        }
        
        errorMsg.classList.add('hidden');

        // 4. Construir prompt usando la función de prompts.js
        const casoObj = casosPrecargados.find(c => c.id === idCaso);
        const promptFinal = generarPromptEstructurado(
            idCaso,
            casoObj ? casoObj.nombre : "Caso Personalizado",
            contexto,
            decision,
            datos,
            restricciones
        );

        // 5. Mostrar el resultado
        document.getElementById('prompt-output').value = promptFinal;
        btnCopy.disabled = false;
    });

    // 6. Copiar al portapapeles
    btnCopy.addEventListener('click', () => {
        const outputText = document.getElementById('prompt-output');
        outputText.select();
        outputText.setSelectionRange(0, 99999); // Para móviles
        navigator.clipboard.writeText(outputText.value)
            .then(() => {
                const originalText = btnCopy.textContent;
                btnCopy.textContent = '¡Copiado!';
                setTimeout(() => {
                    btnCopy.textContent = originalText;
                }, 2000);
            })
            .catch(err => {
                console.error('Error al copiar: ', err);
                alert('No se pudo copiar el texto');
            });
    });
});
