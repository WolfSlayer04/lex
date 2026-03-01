# LexConecta - Plataforma de Contratación Legal (Mérida, Yucatán)

LexConecta es una aplicación web dinámica e interconectada diseñada para facilitar la búsqueda, contratación y comunicación entre clientes y abogados en Mérida, Yucatán.

## Funcionalidades Principales

### 1. Flujo completo de Contratación Legal
*   **Lado Cliente:** Los usuarios pueden explorar un directorio de abogados, ver perfiles detallados y solicitar consultas. El proceso de solicitud está guiado e incluye detalles del caso (tipo de problema jurídico, presupuesto, urgencia).
*   **Lado Abogado:** Los abogados reciben notificaciones en tiempo real en su bandeja de "Nuevas Solicitudes". Pueden revisar los detalles del caso y decidir si **Aceptar** (especificando una tarifa inicial y mensaje introductorio) o **Rechazar** (proporcionando un motivo para el cliente).

### 2. Sistema de Expedientes Centralizados (Mis Casos)
*   Una vez que un abogado acepta una solicitud, esta pasa al estado de **"En Proceso"**.
*   Se crea un registro tanto en el panel de **"Mis Casos"** del abogado como en **"Mis Solicitudes"** del cliente, manteniendo sincronización en tiempo real.
*   Al concluir el trámite, el abogado puede marcar el caso como finalizado, actualizando el estado inmediatamente para el cliente.

### 3. Chat y Mensajería Instantánea Integrada
*   Por cada solicitud enviada a un abogado, se genera automáticamente un canal de comunicación directo.
*   Clientes y abogados pueden intercambiar mensajes, los cuales quedan almacenados en un historial estructurado.
*   El sistema calcula y muestra indicadores de **Mensajes no leídos** en las barras de navegación de ambos usuarios para mantener una comunicación fluida.

### 4. Interfaz Continua y Consistente
*   Paneles protegidos para cada tipo de usuario (`/abogado/*` y `/cliente/*`) utilizando un diseño unificado y premium (`<DashboardSidebar />`).
*   Navegación intuitiva que mantiene la información clave del perfil siempre visible en pantallas amplias.
*   Métricas en los tableros principales calculadas dinámicamente según la interacción en la plataforma (ej. % de Respuesta Rápida según el historial de chat).

## Arquitectura Técnica

La aplicación utiliza un flujo simulado sin backend, almacenando toda la información centralizada a través de un store basado en memoria persistente (`localStorage` - `src/utils/store.js`).

Esta estructura permite probar la interacción en ciclo completo (Cliente -> Abogado -> Cliente) preparándola idealmente para una rápida migración a bases de datos relacionales o de documentos reales (como Firebase o Supabase).
