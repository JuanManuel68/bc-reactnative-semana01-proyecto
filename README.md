# Mi App Personal

**Desarrollador:** Juan Manuel Culma  
**Fecha:** Octubre 2025

## Descripción

Aplicación móvil personal desarrollada con React Native y Expo que muestra mi perfil profesional, habilidades y proyectos.

## Tecnologías Utilizadas

- React Native 0.81.5
- Expo ~54.0.18
- TypeScript ~5.9.2
- React 19.1.0

## Instalación

### Prerrequisitos

- Node.js instalado (versión 18 o superior)
- npm o yarn
- Expo Go en tu dispositivo móvil ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/juanmanuel68/mi-app-personal.git
   cd mi-app-personal
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el proyecto**
   ```bash
   npm start
   ```
   o
   ```bash
   npx expo start
   ```

4. **Ejecutar en tu dispositivo**
   - Abre Expo Go en tu teléfono
   - Escanea el código QR que aparece en la terminal
   - Espera a que la app se cargue

## Comandos Disponibles

```bash
npm start       # Iniciar el servidor de desarrollo
npm run android # Abrir en Android
npm run ios     # Abrir en iOS
npm run web     # Abrir en navegador
```

## Estructura del Proyecto

```
mi-app-personal/
├── components/
│   ├── ProjectCard.tsx    # Componente para mostrar proyectos
│   └── SkillCard.tsx      # Componente para mostrar habilidades
├── App.tsx                # Componente principal
├── package.json           # Dependencias del proyecto
└── README.md             # Este archivo
```

## Características

✅ Perfil personal con avatar  
✅ Información de contacto  
✅ Lista de habilidades técnicas  
✅ Portfolio de proyectos  
✅ Diseño moderno y responsivo  
✅ Navegación suave entre secciones

## Personalización

Para personalizar la app con tu información, edita el archivo `App.tsx` y modifica:

- `personalInfo` - Tu nombre, título, avatar y bio
- `contacts` - Tu email, ubicación y GitHub
- `skills` - Tus habilidades técnicas
- `projects` - Tus proyectos

## Contacto

**GitHub:** [github.com/juanmanuel68](https://github.com/juanmanuel68)  
**Email:** juanmanuel.culma@gmail.com

---

*Desarrollado con ❤️ por Juan Manuel Culma - 2025*
