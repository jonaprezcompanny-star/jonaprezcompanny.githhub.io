# 🎮 BLOCKVERSE 3D

## Juego Sandbox 3D Estilo Minecraft - Mobile First
Motor de voxels 3D completo con mundo infinito, generación procedural, múltiples vistas de cámara y soporte multijugador.

---

## 🌟 CARACTERÍSTICAS PRINCIPALES

### 🎨 Motor 3D Completo
- ✅ Renderizado WebGL con Three.js
- ✅ Mundo infinito con chunks
- ✅ Generación procedural de terreno
- ✅ Sistema de bloques voxel
- ✅ Iluminación dinámica
- ✅ Ciclo día/noche
- ✅ Niebla de distancia

### 📷 Sistema de Cámaras
- ✅ **Primera Persona** - Vista clásica Minecraft
- ✅ **Tercera Persona** - Cámara detrás del jugador
- ✅ **Segunda Persona** - Vista frontal del jugador

### 🌍 Tipos de Mundo
| Tipo | Descripción |
|------|-------------|
| 🌍 **Infinito** | Terreno procedural con biomas, cuevas, minerales y árboles |
| 🏙️ **Ciudad** | Ciudad generada con edificios, calles y farolas |
| 🏜️ **Plano** | Mundo superplano para construcción libre |
| 🏝️ **Islas** | Archipiélago flotante sobre el océano |

### ⛏️ Mecánicas Minecraft
- ✅ Romper bloques (mantener botón ⛏️)
- ✅ Colocar bloques (mantener botón 🧱)
- ✅ 27 tipos de bloques diferentes
- ✅ Inventario y hotbar
- ✅ Física con gravedad y colisiones
- ✅ Modo vuelo (doble tap en saltar)
- ✅ Correr (joystick al máximo)

### 📱 Controles Táctiles
- ✅ Joystick izquierdo: Movimiento
- ✅ Joystick derecho: Mirar/rotar cámara
- ✅ Botón salto: Saltar / Volar arriba
- ✅ Botón romper: Destruir bloques
- ✅ Botón colocar: Poner bloques
- ✅ Hotbar táctil: Seleccionar bloques

### 🔧 Extras
- ✅ Minimapa en tiempo real
- ✅ Coordenadas XYZ
- ✅ Barras de vida y hambre
- ✅ Chat (preparado para multijugador)
- ✅ Guardado local
- ✅ PWA instalable
- ✅ Vibración háptica

---

## 📁 ESTRUCTURA DEL PROYECTO

```
blockverse-3d/
├── index.html      # Juego completo (motor 3D, UI, controles)
├── manifest.json   # Configuración PWA
├── sw.js          # Service Worker para offline
├── server.js      # Servidor multijugador Node.js
├── package.json   # Configuración npm
└── README.md      # Este archivo
```

---

## 🚀 INSTRUCCIONES DE USO

### 1️⃣ Modo Local (Sin servidor)

Simplemente abre `index.html` en cualquier navegador moderno.

```bash
# Opción A: Doble clic en index.html

# Opción B: Servidor local
python -m http.server 8080
# o
npx serve .
```

### 2️⃣ Con Multijugador

```bash
# Paso 1: Instalar dependencias
npm install

# Paso 2: Iniciar servidor
npm start
# o
node server.js

# Paso 3: Abrir en navegador
# http://localhost:3000
```

### 3️⃣ Desde Móvil

1. **Conectar a la misma red WiFi** (PC y móvil)

2. **Obtener IP del PC:**
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   # o
   ip addr
   ```

3. **Abrir en móvil:**
   ```
   http://192.168.1.XXX:3000
   ```
   (Reemplaza XXX con tu IP)

### 4️⃣ Instalar como App (PWA)

**Android (Chrome):**
1. Abre el juego en Chrome
2. Menú ⋮ → "Añadir a pantalla de inicio"
3. ¡Listo! Aparece como app

**iOS (Safari):**
1. Abre en Safari
2. Botón Compartir → "Añadir a inicio"

---

## 🎮 CONTROLES

### Movimiento
| Control | Acción |
|---------|--------|
| 🕹️ Joystick Izquierdo | Caminar |
| 🕹️ Joystick Izquierdo (máximo) | Correr |
| ⬆️ Botón Salto | Saltar |
| ⬆️ Doble tap Salto | Activar/Desactivar vuelo |

### Cámara
| Control | Acción |
|---------|--------|
| 🕹️ Joystick Derecho | Rotar cámara |
| 📷 Botón Cámara | Cambiar vista (1ra/3ra/2da persona) |

### Construcción
| Control | Acción |
|---------|--------|
| ⛏️ Mantener | Romper bloque |
| 🧱 Mantener | Colocar bloque |
| Hotbar | Seleccionar tipo de bloque |

### Menús
| Control | Acción |
|---------|--------|
| ☰ | Pausar juego |
| 🎒 | Abrir inventario |
| 💬 | Abrir chat |

---

## 🧱 TIPOS DE BLOQUES

| ID | Bloque | Color |
|----|--------|-------|
| 1 | Hierba | 🟩 Verde |
| 2 | Tierra | 🟫 Marrón |
| 3 | Piedra | ⬜ Gris |
| 4 | Madera | 🟫 Marrón oscuro |
| 5 | Hojas | 🌿 Verde oscuro |
| 6 | Arena | 🟨 Amarillo |
| 7 | Agua | 🟦 Azul |
| 8 | Adoquín | ⬜ Gris texturado |
| 9 | Tablones | 🟫 Madera clara |
| 10 | Vidrio | 🔲 Transparente |
| 11 | Ladrillo | 🟥 Rojo |
| 12 | Mineral Hierro | ⬜ Gris-naranja |
| 13 | Mineral Carbón | ⬛ Negro |
| 14 | Mineral Oro | 🟨 Dorado |
| 15 | Mineral Diamante | 🔷 Cyan |
| 16 | Bedrock | ⬛ Negro sólido |
| 17 | Nieve | ⬜ Blanco |
| 18 | Hielo | 🔲 Azul claro |
| 19 | Cactus | 🟩 Verde oscuro |
| 20 | Arcilla | ⬜ Gris azulado |
| 21 | Grava | ⬜ Gris moteado |
| 22-24 | Lana | Varios colores |
| 25 | Concreto | ⬜ Gris claro |
| 26 | Carretera | ⬛ Asfalto |
| 27 | Luz | 🟨 Luminoso |

---

## 🌐 MULTIJUGADOR

El servidor soporta:
- ✅ Hasta 20 jugadores simultáneos
- ✅ Sincronización de posición en tiempo real
- ✅ Sincronización de bloques colocados/rotos
- ✅ Chat de texto
- ✅ Persistencia de cambios en el mundo

### Comandos del servidor:
```
Ctrl+C  - Apagar servidor (guarda automáticamente)
```

---

## ⚙️ CONFIGURACIÓN

### Ajustar Render Distance
En `index.html`, busca:
```javascript
const RENDER_DISTANCE = 4; // chunks
```

### Cambiar Semilla del Mundo
```javascript
GameState.seed = 12345; // Tu semilla
```

### Modificar Física
```javascript
const GRAVITY = -25;      // Gravedad
const JUMP_FORCE = 9;     // Fuerza de salto
const PLAYER_SPEED = 5;   // Velocidad normal
const PLAYER_SPRINT_SPEED = 8; // Velocidad corriendo
```

---

## 📱 RENDIMIENTO MÓVIL

### Optimizaciones incluidas:
- Chunks con LOD implícito (solo caras visibles)
- Frustum culling automático de Three.js
- Límite de pixel ratio (max 2x)
- Niebla para ocultar pop-in
- Unload de chunks lejanos

### Recomendaciones:
- Usar Chrome/Safari actualizado
- Cerrar otras apps
- Orientación landscape
- Reducir RENDER_DISTANCE si hay lag

---

## 🔮 EXPANSIONES FUTURAS

El código está preparado para:

1. **Mobs y Enemigos**
   - Sistema de entidades extensible
   - IA básica de pathfinding

2. **Crafting**
   - Sistema de recetas
   - Mesa de crafteo

3. **Redstone**
   - Bloques con lógica
   - Circuitos

4. **Biomas Adicionales**
   - Jungla, Mesa, Taiga
   - Estructuras generadas

5. **Multijugador Avanzado**
   - Autenticación
   - Persistencia en base de datos
   - Chunks del servidor

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### "El juego va lento"
1. Reduce RENDER_DISTANCE a 2-3
2. Cierra otras pestañas/apps
3. Usa Chrome (mejor rendimiento WebGL)

### "No puedo conectar al servidor"
1. Verifica que el servidor esté corriendo
2. Comprueba que estés en la misma red
3. Revisa el firewall

### "Los controles no responden"
1. Recarga la página
2. Verifica que sea pantalla táctil
3. Prueba en modo incógnito

### "No veo el mundo"
1. Espera a que carguen los chunks
2. Muévete para generar terreno
3. Revisa la consola del navegador

---

## 📄 LICENCIA

Proyecto 100% original y de código abierto.
- No utiliza assets propietarios de Minecraft
- Todo el código es original
- Libre para uso personal y comercial

---

## 🎮 ¡A JUGAR!

1. Elige un tipo de mundo
2. Explora el terreno infinito
3. Construye estructuras
4. Cambia entre vistas de cámara
5. ¡Diviértete creando!

**¡Disfruta Blockverse 3D!** 🌍✨
