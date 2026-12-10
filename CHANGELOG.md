
# Changelog - HabitUp

## [1.3.2] - 2026-12-10
### Corregido
- Calculo del progreso semanal y mensual mediante el historial real de habitos.
- Actualizacion dinamica de porcentajes, graficos y estadisticas.
- Lista de evolucion basada en los habitos registrados.
- Eliminacion de mediciones de salud ficticias.
- Adaptacion de las pantallas al area segura del dispositivo.
- Version PATCH por correccion de funcionalidades existentes.
- Issue relacionado: [#40](https://github.com/itsvaleriaalvarez/habitup/issues/40).


## [1.3.1] - 2026-12-10
### Mejorado
- Incorporación de etiquetas y roles de accesibilidad en los elementos interactivos.
- Mejora de las áreas táctiles para facilitar la interacción.
- Ajustes de tamaños de texto y distribución adaptable para mejorar la legibilidad.
- Issue relacionado: [#4](https://github.com/itsvaleriaalvarez/habitup/issues/4).


## [1.3.0] - 2026-12-09
### AÃ±adido
- IncorporaciÃ³n de onboarding de dos pantallas para presentar HabitUp y permitir que cada usuario seleccione sus primeros hÃ¡bitos.
- OpciÃ³n para saltar el onboarding y guardar la selecciÃ³n inicial.
- Persistencia de la selecciÃ³n mediante AsyncStorage para que el onboarding no se repita al volver a abrir la aplicaciÃ³n.
- Issue relacionado: #3.

## [1.2.1] - 2026-12-09
### Corregido
- Contraste accesible (#B45309) unificado en botones principales y barra de navegaciÃ³n inferior.
- Roles semÃ¡nticos y etiquetas de accesibilidad para auditorÃ­a Lighthouse.
- Etiquetas SEO (robots y canonical) en src/app/+html.tsx.
- ActualizaciÃ³n de versiÃ³n a 1.2.1 (versionCode: 4) en app.json.

## [1.2.0] - 2026-12-09
### Mejorado
- Contraste de color en botones principales para cumplir estÃ¡ndares de accesibilidad.
- Metadatos HTML y SEO (src/app/+html.tsx).
- Enlace directo a la PolÃ­tica de Privacidad desde la vista de Perfil.
- ConfiguraciÃ³n de propietario (habitup-catoucb) y versionCode: 3 en app.json.

## [1.1.0] - 2026-11-28
### AÃ±adido
- EstadÃ­sticas semanales, rachas activas y porcentajes de cumplimiento.
- ConfiguraciÃ³n inicial de Expo EAS Build para Android.

## [1.0.0] - 2026-11-15
### AÃ±adido
- CreaciÃ³n, ediciÃ³n y eliminaciÃ³n local de hÃ¡bitos y rutinas diarias (AsyncStorage).
- NavegaciÃ³n principal por pestaÃ±as (Inicio, Calendario, EstadÃ­sticas y Perfil).

