# Changelog - HabitUp

## [1.2.1] - 2026-12-09
### Corregido
- Contraste accesible (`#B45309`) unificado en botones principales y barra de navegación inferior (`BottomNavigation.tsx`, `ProgressCard.tsx`, `TodayRoutine.tsx` e `index.tsx`).
- Roles semánticos y etiquetas de accesibilidad (`accessibilityRole`, `accessibilityLabel`) para auditoría Lighthouse.
- Etiquetas SEO (`robots` y `canonical`) en `src/app/+html.tsx`.
- Actualización de versión a `1.2.1` (`versionCode: 4`) en `app.json`.

## [1.2.0] - 2026-12-09
### Mejorado
- Contraste de color en botones principales para cumplir estándares de accesibilidad.
- Metadatos HTML y SEO (`src/app/+html.tsx`) para auditoría Lighthouse.
- Enlace directo a la Política de Privacidad desde la vista de Perfil.
- Limpieza de opciones marcadas como "próximamente" en la pantalla de Perfil.
- Configuración de propietario (`habitup-catoucb`) y `versionCode: 3` en `app.json`.

## [1.1.0] - 2026-11-28
### Añadido
- Estadísticas semanales, rachas activas y porcentajes de cumplimiento.
- Configuración inicial de Expo EAS Build para Android.

## [1.0.0] - 2026-11-15
### Añadido
- Creación, edición y eliminación local de hábitos y rutinas diarias (`AsyncStorage`).
- Navegación principal por pestañas (Inicio, Calendario, Estadísticas y Perfil).