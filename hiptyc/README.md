# Hiptyc

App de descubrimiento de videos cortos con tema oscuro neón. Construida con Expo y React Native.

## Características

- Feed con filtros por plataforma, país, idioma y orden (likes/tendencia)
- Favoritos locales con AsyncStorage
- Perfil con idioma simulado, estado de plan (Gratis/Premium) y alertas simuladas
- Detalle con reproductor embebido via WebView
- Datos de ejemplo en `assets/data/videos.json`

## Arranque rápido

```bash
npm install
npm run start
```

Escanea el QR con Expo Go en iOS/Android.

## Tecnologías

- Expo Router, React Navigation
- AsyncStorage
- React Native WebView
- Fuentes Poppins de Google Fonts

## Estructura

- `app/(tabs)/index.tsx`: Inicio / Feed
- `app/(tabs)/favorites.tsx`: Favoritos
- `app/(tabs)/profile.tsx`: Perfil
- `app/video/[id].tsx`: Detalle del vídeo
- `context/`: Providers de estado
- `components/`: UI (tarjetas y filtros)
- `assets/data/videos.json`: Datos locales

## Temado

- Fondo: #0A0A0A
- Superficie: #121212
- Primario (Neon Blue): #00F0FF
- Secundario (Neon Pink): #FF0077
- Texto alto: #FFFFFF
- Texto bajo: #A6A6A6
