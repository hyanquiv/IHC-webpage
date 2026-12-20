# Memoria Persistente del Proyecto — Portafolio IHC "Barberos Inc."

## 1. Identidad del Portafolio
* **Equipo:** Barberos Inc.
* **Lema:** *"Asustamos la mala usabilidad y cortamos los problemas de experiencia de usuario"*.
* **Institución:** Escuela Profesional de Ciencia de la Computación — Universidad Nacional de San Agustín de Arequipa (UNSA).
* **Asignatura:** Interacción Humano-Computador (IHC).

---

## 2. Arquitectura Single-Page (`index.html`) y Atmósfera Visual (*Monsters, Inc.*)

* **Portada / Hero (`#inicio`):**
  * Presenta únicamente la identidad de **Barberos Inc.**, el propósito del portafolio en el curso de IHC y un selector rápido (**Jump Cards**) hacia los dos proyectos.
  * **Regla de Portada:** No debe mostrar una lista general de integrantes en la portada, porque la composición del equipo cambia entre proyectos.

* **Proyecto 1 (`#vr-project`): Quarintine Checkpoint (Videojuego en Realidad Virtual) [COMPLETADO]**
  * **Atmósfera y Color:** Tema claro clínico/cuarentena (`bg-white` / `#f8fafc`) con acentos **Azul Sulley (`#0284c7` / `#38bdf8`)** y **Verde Mike Wazowski (`#84cc16`)**, acompañado de un **fondo decorativo SVG/CSS de arte espacial VR** (retícula de perspectiva estereoscópica, visor HUD y ondas de escaneo sanitario en baja opacidad `opacity-[0.06]` y `pointer-events-none`).
  * **Equipo definido dentro de la sección (3 integrantes):**
    1. **Anthony Aroni Jarata**
    2. **Henry Aron Yanqui Vera**
    3. **Luis Alberto Ccalluchi Lopez**

* **Proyecto 2 (`#dataforge-project`): DataForge (Rediseño de Interfaz de IA Generativa para Big Data) [COMPLETADO]**
  * **Atmósfera y Color:** Tema oscuro analítico (`#0B0F19` / `#111827`) con acentos **Morado Randall Boggs (`#9333EA` / `#A855F7`)**, **Azul Sulley (`#38BDF8`)**, **Verde Mike (`#84CC16`)** y **Ámbar/Rojo (`#F59E0B` / `#EF4444`)**, acompañado de un **fondo decorativo SVG/CSS de grafos dirigidos (DAG)** con nodos interconectados por aristas Bézier en baja opacidad (`opacity-15` y `pointer-events-none`).
  * **Equipo definido dentro de la sección (2 integrantes):**
    1. **Henry Aron Yanqui Vera**
    2. **Anthony Aroni Jarata**
    *(Luis Alberto Ccalluchi Lopez dejó el equipo para este proyecto)*.

---

## 3. Principios de IHC y Leyes de la Gestalt Obligatorios
*(Documentados explícitamente en los comentarios del código HTML/CSS/JS)*:

### 3.1. Leyes de la Gestalt
1. **Proximidad:** Agrupación visual inmediata de tarjetas de participantes, citas de usuarios junto a sus metadatos técnicos, y bloques de entrada/salida en nodos de pipeline.
2. **Similitud:** Codificación visual consistente en las tarjetas de integrantes, nodos del pipeline e insignias de estado con paleta compartida.
3. **Región Común:** Contenedores visualmente delimitados con bordes y fondos diferenciados para cada proyecto, flujos paralelos de subagentes y el panel lateral deslizante (*Side Drawer*).
4. **Continuidad:** Líneas de tiempo cronológicas guiadas con conectores visuales y grafos dirigidos acíclicos (DAG) que orientan la lectura natural.
5. **Figura-Fondo:** Diferenciación nítida entre los lienzos con arte SVG de fondo en baja opacidad y las tarjetas elevadas de alto contraste.

### 3.2. Principios de Diseño de Pantallas e IHC
1. **Legibilidad y Contraste:** Cumplimiento riguroso de estándares WCAG AA/AAA tanto en el tema claro (`#vr-project`) como en el tema oscuro (`#dataforge-project`).
2. **Redundancia:** Combinación triple obligatoria: **Ícono vectorial + Etiqueta textual + Código de color semántico** en cada estado de validación, restricción o métrica.
3. **Minimización del Coste de Acceso:** Barra lateral flotante colapsable con `ScrollSpy` bidireccional (con sub-enlaces desplegables para ambos proyectos), tarjetas de salto rápido en portada (*Jump Cards*), navegación por teclado accesible y botón flotante `Back to top`.
4. **Conocimiento en el Mundo vs. Conocimiento en la Cabeza:** Controles visibles y explícitos, numeración clara de fases/tareas, y sugerencias contextuales proactivas (*Action Chips*).

---

## 4. Regla de Fallback para Imágenes Faltantes
* Ninguna imagen en `img/DataForge/` debe mostrarse rota si aún no existe en el repositorio o falla en la carga:
  * **Prohibido:** Mostrar el ícono nativo de imagen rota del navegador o colapsar el layout.
  * **Requisito obligatorio:** El contenedor `.img-placeholder-slot` debe reservar sus dimensiones (`aspect-ratio: 16/9`, `min-height: 260px`), fondo `#111827`, borde punteado (`2px dashed #38BDF8`), ícono vectorial, título de la figura y el texto `"Espacio reservado para: img/DataForge/[archivo].png"`.
