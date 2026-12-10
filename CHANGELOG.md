
# Changelog - HabitUp

## [1.3.0] - 2026-12-09
### Añadido
- Incorporación de onboarding de dos pantallas para presentar HabitUp y permitir que cada usuario seleccione sus primeros hábitos.
- Opción para saltar el onboarding y guardar la selección inicial.
- Persistencia de la selección mediante AsyncStorage para que el onboarding no se repita al volver a abrir la aplicación.
- Issue relacionado: #3.

## [1.2.1] - 2026-12-09
### Corregido
- Contraste accesible (#B45309) unificado en botones principales y barra de navegación inferior.
- Roles semánticos y etiquetas de accesibilidad para auditoría Lighthouse.
- Etiquetas SEO (robots y canonical) en src/app/+html.tsx.
- Actualización de versión a 1.2.1 (versionCode: 4) en app.json.

## [1.2.0] - 2026-12-09
### Mejorado
- Contraste de color en botones principales para cumplir estándares de accesibilidad.
- Metadatos HTML y SEO (src/app/+html.tsx).
- Enlace directo a la Política de Privacidad desde la vista de Perfil.
- Configuración de propietario (habitup-catoucb) y versionCode: 3 en app.json.

## [1.1.0] - 2026-11-28
### Añadido
- Estadísticas semanales, rachas activas y porcentajes de cumplimiento.
- Configuración inicial de Expo EAS Build para Android.

## [1.0.0] - 2026-11-15
### Añadido
- Creación, edición y eliminación local de hábitos y rutinas diarias (AsyncStorage).
- Navegación principal por pestañas (Inicio, Calendario, Estadísticas y Perfil).
