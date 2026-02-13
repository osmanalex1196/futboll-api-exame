# ⚽ Futboll API – React Web App

Aplicación web desarrollada en React estrae la informacion de API pública de fútbol (TheSportsDB) para mostrar equipos y sus partidos recientes.
---

## 📌 Descripción

La aplicación permite buscar equipos de fútbol y visualizar información detallada sobre cada uno, incluyendo:

- Nombre del equipo  
- Escudo  
- País de origen  
- Estadio  
- Últimos partidos jugados  

Además, cuenta con un sistema de favoritos y un comparador de equipos.

### 🔍 Búsqueda 
- Permite buscar equipos por nombre.
- Los resultados se obtienen desde la API TheSportsDB.
- Muestra los equipos en tarjetas.

### 📋 Detalle del Equipo
Al seleccionar un equipo se muestra:

- Nombre
- Escudo
- País
- Estadio
- Últimos 5 partidos con:
  - Fecha
  - Marcador

### ⭐ Favoritos
- Permite guardar equipos favoritos.
- Se almacenan en el navegador usando LocalStorage.

### ⚖️ Comparador
- Permite comparar dos equipos.
- Muestra últimos y próximos partidos.

### ⏳ Manejo de Estados
- Indicador de carga (loading).
- Mensajes de error si falla la API.

---

## 🛠️ Tecnologías Utilizadas

- React + Vite
- JavaScript ES6
- React Router
- Fetch API
- CSS personalizado
- TheSportsDB API

---

## 🌐 API Utilizada

Se utilizó la API pública:

**TheSportsDB**  
https://www.thesportsdb.com/api.php

Endpoints principales:

- Búsqueda de equipos
- Detalle de equipo
- Últimos partidos
- Próximos partidos