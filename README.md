 #  App de Gestión de Tareas – React Native + Expo

Esta aplicación móvil permite a los usuarios *gestionar sus tareas diarias* de forma simple y rápida.  
El proyecto fue desarrollado utilizando *React Native, **Expo, navegación con **React Navigation*, componentes reutilizables y un hook personalizado para manejar el estado de las tareas.


## Características principales

### 1. Pantalla de Inicio de Sesión (Login)
- El usuario ingresa su nombre para identificarse.
- Navega a la pantalla principal después del login.

###  2. Pantalla Principal – “Mis Tareas”
- Agrega nuevas tareas.
- Lista las tareas creadas.
- Diseño limpio y minimalista.
- Componentes reutilizables como ButtonPrimary e InputField.

###  3. Arquitectura del Proyecto
- *components/* → Botones, inputs y elementos reutilizables.  
- *screens/* → Cada pantalla de la app (Login y Home).  
- *hooks/* → Hook personalizado useTasks para manejar tareas.  
- *utils/* → Archivos de utilidades como colores.  
- *navigation/* → Archivo con la configuración del Stack Navigator.

---

## Tecnologías Utilizadas
- *React Native*
- *Expo*
- *TypeScript*
- *React Navigation*
- *React Native Gesture Handler*

---

## Estructura del proyecto
 src/
├─ components/
│   ├─ ButtonPrimary.tsx
│   ├─ InputField.tsx
│   └─ TaskItem.tsx
├─ hooks/
│   └─ useTasks.ts
├─ navigation/
│   └─ ReactRouterNavigator.tsx
├─ screens/
│   ├─ LoginScreen.tsx
│   └─ HomeScreen.tsx
├─ utils/
│   └─ colors.ts
