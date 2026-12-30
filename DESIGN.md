---
name: Práctica ICFES
description: Estudio nocturno de enfoque para preparar el examen Saber 11 con alto contraste, cero fatiga visual y práctica inmediata.
colors:
  amber: "#F59E0B"
  amber-hover: "#D97706"
  amber-soft: "#FBBF24"
  emerald: "#34D399"
  rose: "#FB7185"
  sky: "#38BDF8"
  violet: "#A78BFA"
  obsidian: "#0B0F17"
  surface: "#131A26"
  surface-recessed: "#0F1520"
  surface-active: "#1B2434"
  line: "#1E293B"
  line-strong: "#334155"
  ice: "#F8FAFC"
  slate-body: "#E2E8F0"
  slate-muted: "#94A3B8"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.15rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  md: "8px"
  control: "10px"
  row: "12px"
  panel: "16px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.amber-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    padding: "14px 22px"
  input-studio:
    backgroundColor: "{colors.surface-recessed}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    padding: "13px 16px"
  studio-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ice}"
    rounded: "{rounded.panel}"
---

# Design System: Práctica ICFES

## Overview

**Creative North Star: "Estudio Nocturno de Enfoque"**

Práctica ICFES es una estación moderna de estudio en modo oscuro diseñada para estudiantes colombianos de grados 10° y 11° que preparan el examen Saber 11 desde el celular o el computador. Su superficie de grafito profundo elimina el deslumbramiento en sesiones prolongadas, mientras un acento ámbar cálido guía la atención hacia la acción principal sin caer en gamificación infantil (`laravel-quiz-livewire`) ni estéticas vintage.

**Key Characteristics:**
- Jerarquía nítida por capas oscuras (`#0B0F17` → `#131A26` → `#1B2434`) con bordes finos de `1px` (`#1E293B`).
- Acento principal en ámbar eléctrico cálido (`#F59E0B`) con texto oscuro (`#0B0F17`) para máximo contraste.
- Cinco indicadores cromáticos discretos (ámbar, cielo, rosa, esmeralda y violeta) que identifican cada área oficial del Saber 11.
- Tipografía geométrica contemporánea (`Bricolage Grotesque`) combinada con lectura limpia (`Public Sans`) y datos tabulares (`JetBrains Mono`).

## Colors

Una paleta nocturna de alto contraste pensada para leer textos extensos y resolver preguntas sin fatiga ocular.

### Primary
- **Ámbar de Lámpara (`amber`)** (`#F59E0B`): Botones primarios, pestañas activas, indicador de área seleccionada y reloj en modo simulacro.
- **Ámbar Profundo (`amber-hover`)** (`#D97706`): Estado hover de acciones primarias.
- **Ámbar Suave (`amber-soft`)** (`#FBBF24`): Enlaces secundarios de énfasis y texto sobre chips traslúcidos (`amber/15`).

### Secondary
- **Esmeralda de Acierto (`emerald`)** (`#34D399`): Confirmación de respuesta correcta y conteo de aciertos, siempre junto a etiqueta textual.
- **Rosa de Revisión (`rose`)** (`#FB7185`): Respuestas a revisar, errores de formulario y acción de cerrar sesión.

### Tertiary
- **Cielo (`sky`)** (`#38BDF8`) y **Violeta (`violet`)** (`#A78BFA`): Puntos identificadores de Matemáticas e Inglés en la lista de áreas.

### Neutral
- **Obsidiana (`obsidian`)** (`#0B0F17`): Fondo principal de la aplicación.
- **Superficie de Estudio (`surface`)** (`#131A26`): Paneles principales de ejercicios, tarjetas de métricas y formularios.
- **Superficie Hundida (`surface-recessed`)** (`#0F1520`): Bloques de contexto de lectura, opciones en reposo e inputs.
- **Superficie Activa (`surface-active`)** (`#1B2434`): Fila de área seleccionada y caja de explicación revelada.
- **Línea / Línea Fuerte (`line` / `line-strong`)** (`#1E293B` / `#334155`): Separadores de 1px y bordes de foco/hover.
- **Hielo / Cuerpo / Pizarra (`ice` / `slate-body` / `slate-muted`)** (`#F8FAFC` / `#E2E8F0` / `#94A3B8`): Jerarquía de lectura con contraste superior a 4.5:1.

### Named Rules
**The Lamp-Focus Rule.** El ámbar (`#F59E0B`) ilumina una sola acción principal y el elemento activo por vista; nunca se usa como fondo de secciones extensas ni como brillo neón decorativo.

### Light / Dark Theme Switch
El sistema arranca en modo oscuro (`data-theme="dark"`) e incluye un interruptor persistente en la cabecera (`localStorage: icfes-theme`) que alterna a modo claro (`data-theme="light"`) reasignando los tokens semánticos sobre papel frío (`#F8FAFC`), paneles blancos (`#FFFFFF`), tinta pizarra (`#0F172A` / `#475569`) y acentos ámbar/esmeralda/rosa oscurecidos para conservar contraste ≥ 4.5:1.

## Typography

**Display Font:** Bricolage Grotesque (fallback: ui-sans-serif, system-ui, sans-serif)
**Body Font:** Public Sans (fallback: ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (fallback: ui-monospace, SFMono-Regular, monospace)

**Character:** Bricolage Grotesque aporta carácter contemporáneo y firmeza a los titulares sin caer en plantillas genéricas; Public Sans garantiza lectura descansada en párrafos largos sobre fondo oscuro; JetBrains Mono queda estrictamente para números, tiempos y teclas `A`–`D`.

### Hierarchy
- **Display** (800, `clamp(2.4rem, 5vw, 4.15rem)`, line-height `0.98`, tracking `-0.035em`): Titular principal de portada.
- **Headline** (800, `2.25rem`–`3rem`, line-height `1.1`): Encabezado de cada área en práctica y títulos de acceso.
- **Title** (700, `1.125rem`–`1.5rem`, line-height `1.3`): Enunciados de preguntas y subtítulos de paneles.
- **Body** (400/600, `1rem`, line-height `1.6`, medida máxima `62ch`–`68ch`): Textos de lectura, opciones y explicaciones.
- **Mono** (600, `0.75rem`, `tabular-nums`): Reloj `15:00`, duraciones (`65 min`), numeración `01–05` y teclas `A`–`D`.

### Named Rules
**The No-Kicker Rule.** Los titulares abren cada sección directamente sin etiquetas en mayúsculas flotando encima.

## Layout

Contenedor centrado `max-w-7xl` (`1280px`) con cabecera fija translúcida (`bg-obsidian/90 backdrop-blur-md`). En portada (`lg`), retícula asimétrica `1.02fr 0.98fr` con propuesta + lista interactiva de 5 áreas a la izquierda y tarjeta interactiva fija (`lg:sticky`) a la derecha. En práctica (`lg`), proporción `1.5fr 0.75fr` entre el área de lectura/pregunta y el riel lateral de cronómetro y avance.

## Elevation & Depth

La profundidad nace del contraste tonal entre `obsidian` (`#0B0F17`), `surface-recessed` (`#0F1520`), `surface` (`#131A26`) y `surface-active` (`#1B2434`), reforzado por bordes nítidos de `1px` y una sombra profunda muy suave en paneles principales.

### Shadow Vocabulary
- **Studio Panel Depth** (`0 20px 44px -24px rgba(0, 0, 0, 0.7)`): Elevación discreta de paneles principales de práctica y acceso.

## Shapes

Esquinas modernas y consistentes: `16px` (`rounded-2xl`) para paneles principales, `12px` (`rounded-xl`) para filas de áreas y opciones de respuesta, `10px` (`rounded-lg` / `10px`) para botones e inputs, y `6px` (`rounded-md`) para teclas `A`–`D` y etiquetas.

## Components

### Buttons
- **Primary (`btn-amber`):** Fondo `#F59E0B`, texto `#0B0F17`, radio `10px`, padding `14px 24px`, peso `700`. Hover a `#D97706` con elevación `-1px`.
- **Secondary (`btn-studio`):** Fondo `#131A26`, borde `#334155`, texto `#F8FAFC`, radio `10px`, hover a `#1B2434`.

### Inputs / Fields
- **Style (`input-studio`):** Fondo `#0F1520`, borde `#334155`, texto `#F8FAFC`, placeholder `#94A3B8`, radio `10px`, cursor ámbar.
- **Focus:** Borde `#F59E0B` y halo suave `0 0 0 3px rgba(245, 158, 11, 0.16)`.
- **Error:** Borde `#FB7185` con alerta textual `role="alert"`.

### Interactive Area Selector
- Filas de `min-h-14` en `rounded-xl` con punto de color por área, número monoespaciado `01`–`05`, nombre del área y tiempo oficial. Al pasar el cursor o enfocar, sincroniza en vivo la pregunta ilustrativa del panel derecho.

## Do's and Don'ts

### Do:
- **Do** mantener contraste ≥ 4.5:1 en todo texto sobre fondos oscuros (`#F8FAFC`, `#E2E8F0`, `#94A3B8`).
- **Do** acompañar siempre los estados de respuesta correcta (`emerald`) o incorrecta (`rose`) con etiqueta textual explícita.
- **Do** etiquetar claramente los ejercicios de demostración como «Ejemplo ilustrativo» o «Ejercicio ilustrativo».

### Don't:
- **Don't** usar botones redondeados tipo cápsula con sombra 3D dura ni estética gamificada (territorio del proyecto padre `laravel-quiz-livewire`).
- **Don't** añadir brillos neón difusos ni gradientes arcoíris decorativos sobre el fondo oscuro.
- **Don't** fabricar puntajes reales de usuarios ni afirmar que el banco completo ya está persistido en base de datos.
