import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>HabitUp - Seguimiento de Hábitos y Rutinas</title>
        <meta
          name="description"
          content="HabitUp es tu aplicación para crear, seguir y cumplir tus hábitos y rutinas diarias de entrenamiento y bienestar."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://itsvaleriaalvarez.github.io/habitup/" />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}