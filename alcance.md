# Hirahira (ひらひら): alcance del proyecto

> Práctica de hiragana en el navegador. Documento vivo: se ajusta si el alcance cambia.

## 1. Objetivo

Una web para practicar hiragana en el navegador: ver caracteres, escribir su romaji, recibir retroalimentación y seguir el progreso. Sirve para estudiar y para el portafolio, así que debe estar **desplegada, usable y bien explicada**.

## 2. Público

Una persona que está aprendiendo hiragana desde cero, en español, desde el computador o el celular.

## 3. Versión 1.0 (lo que sí o sí)

| Vista | Qué hace |
|---|---|
| **Inicio** | Presenta la app y lleva a cada sección, con transiciones de aparición y desaparición. |
| **Tarjetas** | Muestra un carácter al azar, sin repetir hasta terminar la ronda. Botón para mostrar u ocultar el romaji. Filtro por grupos (vocales, fila-k, fila-s...). |
| **Escritura** | Muestra un carácter y el usuario escribe el romaji. Valida (acepta variantes como `shi`/`si`) y lleva puntaje de aciertos. |
| **Progreso** | Aciertos y fallos por carácter, guardados en `localStorage`. |

Transversal a todas las vistas:
- Colores y tipografía desde `tokens.css`.
- Se ve bien en celular y en computador.
- Respeta `prefers-reduced-motion`.
- Navegable con teclado, con foco visible.

## 4. Fuera de alcance en 1.0 (después)

- **1.1**: sección de **palabras** (con un `.json` propio).
- **1.2**: **repetición espaciada** (sistema Leitner).
- **Futuro**: API externa de palabras (requiere proxy por CORS), katakana, kanji, modo claro.
- **No se hará**: cuentas de usuario, backend propio, base de datos en servidor.

## 5. Datos

- `bd.json` con los caracteres: `caracter`, `romaji`, `grupo`.
- **Decidido**: en 1.0 solo los 46 básicos. Los sonidos con dakuten (が, ざ...) y los combinados (きゃ, しゅ...) quedan para una versión posterior, como grupos nuevos en el mismo `bd.json`.

## 6. Restricciones técnicas

- HTML, CSS y JavaScript puro (sin React por ahora).
- Sin dependencias externas salvo las fuentes (Shippori Antique B1, DM Sans).
- Lógica separada de la interfaz: funciones puras (barajar, validar, elegir) en archivos aparte del DOM.
- Despliegue en GitHub Pages.

## 7. Criterios para dar 1.0 por terminada

- [ ] Las cuatro vistas funcionan y se puede navegar entre ellas.
- [ ] Las 46 tarjetas salen sin repetirse en cada ronda.
- [ ] La validación acepta las variantes comunes de romaji.
- [ ] El progreso sobrevive al recargar la página.
- [ ] Probada en celular.
- [ ] Desplegada con enlace público.
- [ ] README con descripción, capturas y decisiones técnicas (por qué Fisher-Yates, cómo se cargan los datos).

## 8. Orden de trabajo sugerido

1. Maquetado de las vistas (HTML + CSS con tokens), sin lógica.
2. Alternar entre vistas con JS, sin animación.
3. Conectar la lógica que ya existe (tarjetas) y agregar filtro por grupos.
4. Vista de escritura con validación y puntaje.
5. Progreso en `localStorage`.
6. Transiciones y pulido.
7. Despliegue y README.
8. Pendiente corto: que el último carácter de una ronda no sea el primero de la siguiente.

## 9. Decisiones abiertas

- **Decidido**: la vista Progreso entra en 1.0.
- **Decidido**: el proyecto se llama **Hirahira (ひらひら)**.