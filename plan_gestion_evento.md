# UNIVERSIDAD NACIONAL EVANGÉLICA (UNEV)
### FACULTAD DE HUMANIDADES
### CÁTEDRA DE EDUCACIÓN FÍSICA Y DEPORTE

---

# PLAN DE GESTIÓN INTEGRAL DE EVENTOS DEPORTIVOS
## PROYECTO: "UNEV SMART RUN 10K - 1RA CARRERA TECNOLÓGICA INTERUNIVERSITARIA EN EL MALECÓN"

**Materia:** Tecnología Deportiva  
**Docente:** Catherine Polanco  
**Participantes:**  
*   Dominga Rodríguez  
*   Leandro Fulcar  

**Fecha:** Agosto, 2026  
**Lugar:** Santo Domingo, República Dominicana  

---

## 1. RESUMEN EJECUTIVO

El presente documento detalla el **Plan de Gestión Integral** para la realización de la **"UNEV Smart Run 10K"**, la primera carrera tecnológica interuniversitaria organizada por la Universidad Nacional Evangélica (UNEV). Este evento deportivo se llevará a cabo en la emblemática ruta del **Malecón de Santo Domingo** (Avenida George Washington), combinando la exigencia atlética con un despliegue de **Tecnologías de la Información y Comunicación (TIC)** y sensores de alto rendimiento.

El núcleo operativo se gestiona digitalmente a través de tres pilares de software: **Microsoft Project** para el control del cronograma y la ruta crítica, **Trello** para la coordinación de tareas ágiles del comité organizador, y **Microsoft Excel** para el modelado financiero interactivo y cálculo de puntos de equilibrio. 

A nivel de campo, el evento despliega un ecosistema de hardware compuesto por **cronometraje electrónico de chips RFID**, **drones de vigilancia aérea** con cámaras térmicas, una **aplicación móvil oficial** con seguimiento de corredores vía GPS y botón de alerta médica (SOS), y **monitores de telemetría biométrica** en tiempo real para deportistas de élite.

Para auditar y experimentar de forma interactiva el proyecto, se ha desarrollado una aplicación web de simulación integral, accesible localmente mediante el archivo [**`simulador_evento.html`**](simulador_evento.html).

---

## 2. INTRODUCCIÓN Y JUSTIFICACIÓN

La gestión de eventos deportivos modernos exige superar los esquemas analógicos y de comunicación fragmentada. En la materia de **Tecnología Deportiva**, se analiza cómo la convergencia de redes, hardware y software especializados mitiga los riesgos de seguridad, elimina los errores humanos en el cronometraje y permite un control de costes preciso.

La **"UNEV Smart Run 10K"** se traslada al circuito del **Malecón de Santo Domingo** debido a su idoneidad espacial, visibilidad pública y facilidades de acceso. El uso de la costanera de la Av. George Washington proporciona un trazado plano ideal para corredores de fondo, pero exige una logística estricta en el cierre de vías y despliegue médico. La justificación de este plan radica en aplicar un modelo tecnológico replicable en el deporte dominicano, enlazando la academia con la innovación logística en tiempo real.

---

## 3. OBJETIVOS DEL EVENTO (SMART)

Hemos estructurado objetivos claros, cuantificables y acotados en el tiempo:

1.  **Participación:** Inscribir a **1,200 corredores** (800 de la comunidad estudiantil de la UNEV y 400 atletas externos) en un periodo de 45 días a través del formulario digital integrado.
2.  **Seguridad y Tránsito:** Realizar el cierre total de la calzada sur de la Av. George Washington (dirección Oeste-Este) durante 4 horas, coordinado con la DIGESETT y señalizado en tiempo real en plataformas GPS (Waze, Google Maps).
3.  **Precisión del Tiempo de Carrera:** Registrar el tiempo neto de carrera de cada atleta con una tasa de error inferior al **0.1%** mediante el sistema de alfombras receptoras RFID sincronizadas en la salida, kilómetro 5 (punto de retorno) y meta.
4.  **Tiempos de Respuesta Médica:** Desplegar una red de atención capaz de llegar a cualquier punto del circuito del Malecón en menos de **2 minutos**, asistida por el monitoreo satelital en vivo de los corredores que activen el SOS de la App.
5.  **Control Presupuestario:** Mantener la contabilidad de egresos con una variación máxima del **3%** con respecto a lo proyectado en la hoja de cálculo de Excel.

---

## 4. CALENDARIO DE PLANIFICACIÓN Y RUTA CRÍTICA (MS PROJECT)

La planificación temporal contempla un ciclo de **12 semanas** de trabajo coordinado. A través del uso avanzado de **MS Project**, se trazaron las actividades secuenciales, dependencias e hitos clave.

### 4.1. Fases del Proyecto
1.  **Fase de Iniciación (Semanas 1-2):** Aprobación del circuito por la alcaldía del Distrito Nacional, convenios con patrocinadores máster y apertura de la cuenta de control presupuestario.
2.  **Desarrollo Tecnológico (Semanas 3-6):** Puesta en producción del servidor de inscripciones, testeo de red inalámbrica 4G/5G en el Malecón para transmisión RFID y programación del backend de la App oficial.
3.  **Comercialización y Captación (Semanas 7-10):** Campaña de marketing en redes, entrega digital de pases e inscripciones directas.
4.  **Logística y Ensayos (Semanas 11-12):** Armado de kits, calibración del sistema de cronometraje y simulación del despliegue de seguridad con drones.
5.  **Ejecución y Post-Evento (Semana 13):** Ejecución de la carrera, publicación instantánea de resultados y balance financiero final.

### 4.2. Tabla de Ruta Crítica (MS Project Data)

La ruta crítica representa la cadena de tareas cuyo retraso pospone inevitablemente el día de la carrera.

| ID | Nombre de la Tarea | Duración (Días) | Predecesores | ¿Es Ruta Crítica? | Recurso Asignado |
|:---|:---|:---:|:---|:---:|:---|
| 1 | Obtención de permisos municipales e institucionales | 10 | Ninguno | **Sí** | Comité Legal |
| 2 | Contratación de empresa proveedora de chips RFID | 5 | 1 | **Sí** | Dirección Técnica |
| 3 | Desarrollo e integración del sistema de inscripciones web | 12 | 2 | **Sí** | Equipo TI |
| 4 | Fase de inscripciones en línea y mercadeo digital | 25 | 3 | **Sí** | Comité Comunicación |
| 5 | Asignación y codificación de Chips RFID a números de corredor | 6 | 4 | **Sí** | Dirección Técnica |
| 6 | Compra de insumos y contratación de logística física (vallas, carpas) | 8 | 1 | No | Comité Logística |
| 7 | Reclutamiento y capacitación de voluntarios | 7 | 4 | No | Dirección Humana |
| 8 | Configuración y pruebas de campo del arco de meta y antenas RFID | 3 | 5, 6 | **Sí** | Soporte Técnico / TI |
| 9 | Entrega de Kits de Competidor (Número, Chip, Camiseta) | 3 | 5, 7 | **Sí** | Comité Logística |
| 10 | **Ejecución de la Carrera "UNEV Smart Run 10K"** | 1 | 8, 9 | **Sí** | Todo el Comité |
| 11 | Procesamiento de resultados y envío de reportes de tiempos | 2 | 10 | **Sí** | Equipo TI / Cronometraje |

### 4.3. Gráfico Gantt de MS Project

El cronograma y ruta crítica de Project han sido simulados digitalmente. A continuación se presenta el Gantt de planificación:

![Cronograma Gantt de MS Project](images/gantt_chart.jpg)

---

## 5. ORGANIZACIÓN Y RECURSOS (MATRIZ RACI)

El Comité Organizador de la UNEV está liderado por los participantes del proyecto: **Dominga Rodríguez** (Logística y Operación) y **Leandro Fulcar** (TI y Dirección Técnica).

### Matriz de Responsabilidades (RACI)

| Tarea Clave | Dirección General | Dir. Técnica | Dir. Logística | Dir. TI | Dir. Médica | Dir. Marketing |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Definición de Ruta | **A** | **R** | **C** | **I** | **C** | **I** |
| Configuración de Base de Datos y App | **A** | **C** | **I** | **R** | **I** | **C** |
| Compra e Importación de Chips RFID | **A** | **R** | **C** | **C** | **I** | **I** |
| Permisos de Tránsito y Vialidad | **R** | **C** | **C** | **I** | **C** | **I** |
| Plan de Seguridad y Puestos Médicos | **A** | **C** | **C** | **I** | **R** | **I** |
| Campaña de Patrocinio y Medios | **A** | **I** | **I** | **I** | **I** | **R** |
| Operación de Antenas el Día D | **I** | **A** | **C** | **R** | **I** | **I** |

*Leyenda: **R** (Responsable de ejecutar), **A** (Aprobador/Responsable último), **C** (Consultado), **I** (Informado).*

---

## 6. LOGÍSTICA DEL CIRCUITO EN EL MALECÓN Y SEGURIDAD

El circuito oficial comprende un trayecto lineal de 10 km que inicia frente al **Parque Eugenio María de Hostos**, recorre la Avenida George Washington hacia el oeste hasta el punto de retorno en el **Centro de los Héroes (La Feria)** y finaliza de vuelta en el punto de partida.

### 6.1. Planificación de Puntos de Control y Logística de Recorrido

| Punto Kilométrico | Infraestructura Requerida | Personal Asignado | Tecnologías Desplegadas | Función Principal |
| :---: | :--- | :--- | :--- | :--- |
| **KM 0 (Salida - P. de Hostos)** | Arco de meta inflable, vallas, tarima de prensa, área de jueces. | 15 Voluntarios, 4 Técnicos TI, 2 Médicos | Antenas RFID lectoras en suelo, pantallas LED de salida, cámara de salida | Salida masiva por oleadas, registro de hora exacta de salida (Tiempo Neto) |
| **KM 2.5 (Obelisco Hembra)** | Mesa de hidratación 1, carpa de primeros auxilios | 8 Voluntarios, 1 Paramédico | Sistema de comunicación por radio UHF | Primer punto de hidratación (agua) y atención médica menor |
| **KM 5 (Retorno - La Feria)** | Arco de control intermedio, mesa de hidratación 2, punto de control de tránsito | 10 Voluntarios, 2 Técnicos TI, 1 Ambulancia | Antena RFID intermedia, antena de retransmisión LTE, sensor meteorológico | Registro de paso intermedio de corredores para evitar atajos y reportar tiempos en vivo |
| **KM 7.5 (Adrian Tropical)** | Mesa de hidratación 3, carpa médica móvil | 8 Voluntarios, 1 Paramédico | Radios UHF, enlace con la App central | Último punto de hidratación previo a la recta final |
| **KM 10 (Meta - P. de Hostos)** | Arco final, zona de recuperación, carpa médica principal, tarima de premiación | 20 Voluntarios, 6 Técnicos TI, 2 Ambulancias | Antena de cronometraje doble RFID, videocámara de fotofinish, pantallas de visualización de tiempos instantáneos | Registro final de tiempo, entrega de medallas inteligentes con código QR de resultados |

### 6.2. Planificación de Seguridad y Emergencias Asistida por TICs

La seguridad en el Malecón requiere la integración de recursos humanos e instrumentación digital:

*   **Vigilancia Aérea por Drones:** Se desplegarán 2 drones DJI Phantom con cámaras térmicas que sobrevolarán el circuito a una altura de 40 metros. Su señal de video se transmite en vivo al Centro de Control. Esto permite detectar caídas masivas o embotellamientos inmediatamente.
*   **Patrullaje Médico en Bicicleta:** Dos paramédicos equipados con desfibriladores portátiles (DEA) patrullarán en bicicleta los tramos KM 2.5 - 5 y KM 5 - 7.5, comunicados vía radio UHF y localizados por GPS.
*   **Enlace de Botón de Pánico (App SOS):** Si un corredor presiona el botón SOS en la aplicación oficial del evento, el Centro de Operaciones recibe una alerta con su ubicación satelital precisa, notificando de inmediato a la ambulancia más cercana.

---

## 7. PRESUPUESTO DETALLADO (SIMULADOR DE EXCEL)

El presupuesto del proyecto ha sido modelado en una hoja de cálculo digital interactiva. A continuación se presentan las tablas de ingresos y egresos:

### 7.1. Tabla de Egresos (Costos del Evento)

| Categoría | Descripción del Concepto | Tipo de Costo | Cantidad | Costo Unitario (RD$) | Costo Total (RD$) |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Tecnología** | Alquiler de sistema RFID y compra de 1,200 chips descartables | Variable | 1,200 | 150 | 180,000 |
| **Tecnología** | Servidor AWS, desarrollo y publicación de la App móvil del evento | Fijo | 1 | 45,000 | 45,000 |
| **Infraestructura** | Alquiler de arcos de meta, vallas de seguridad y tarima de sonido | Fijo | 1 | 85,000 | 85,000 |
| **Materiales** | Camisetas oficiales microfibra dry-fit sublimadas | Variable | 1,200 | 250 | 300,000 |
| **Materiales** | Medallas metálicas de participación con QR personalizado | Variable | 1,200 | 100 | 120,000 |
| **Logística** | Hidratación (2,400 botellas de agua y 1,200 bebidas isotónicas) | Variable | 1 | 40,000 | 40,000 |
| **Logística** | Ambulancias de soporte avanzado con personal médico | Fijo | 2 | 15,000 | 30,000 |
| **Personal** | Alimentación, camisetas e incentivo para voluntarios | Variable | 120 | 500 | 60,000 |
| **Marketing** | Publicidad en redes sociales (Meta Ads, Google Ads) | Fijo | 1 | 25,000 | 25,000 |
| **Premiación** | Premios en efectivo para ganadores categorías masculina y femenina | Fijo | 6 | 15,000 | 90,000 |
| **Administración**| Fondo de contingencia y emergencias (10% de costos totales aprox.) | Fijo | 1 | 95,000 | 95,000 |
| **TOTAL EGRESOS** | | | | | **RD$ 1,070,000** |

### 7.2. Tabla de Ingresos (Fuentes de Financiamiento)

| Origen del Ingreso | Detalle del Concepto | Cantidad | Tarifa/Aporte (RD$) | Ingreso Total (RD$) |
| :--- | :--- | :---: | :---: | :---: |
| **Inscripciones Estudiantes** | Tarifa preferencial para alumnos activos UNEV (con matrícula) | 800 | 450 | 360,000 |
| **Inscripciones General** | Venta de boletos al público general externo | 400 | 900 | 360,000 |
| **Patrocinador Master** | Aporte en efectivo de Marca Deportiva (Derecho a logo en camiseta) | 1 | 250,000 | 250,000 |
| **Patrocinadores Oro** | Aporte de marcas de bebidas, telecomunicaciones y salud (3 marcas) | 3 | 75,000 | 225,000 |
| **Apoyo Institucional** | Subsidio otorgado por la Rectoría de la UNEV para fomento del deporte | 1 | 100,000 | 100,000 |
| **TOTAL INGRESOS** | | | | **RD$ 1,295,000** |

*   **Superávit Esperado:** **RD$ 225,000**
*   **Punto de Equilibrio:** **951 corredores** (Número mínimo de inscritos para no generar pérdidas).

---

## 8. INTEGRACIÓN DE HERRAMIENTAS TIC: DEFINICIÓN Y APLICACIÓN

El núcleo académico de este proyecto radica en la simulación y descripción del uso de las siguientes herramientas digitales:

### 8.1. Microsoft Excel
*   **Definición:** Software de hoja de cálculo que permite organizar y procesar datos estructurados en filas y columnas utilizando operaciones lógicas y matemáticas.
*   **Para qué se usa:** Se utiliza para la gestión presupuestaria, análisis de costos variables y fijos, y cálculo matemático del punto de equilibrio operativo.
*   **Aplicación en el evento:** Permite ingresar cambios en las tarifas de inscripción o patrocinios y recalcular instantáneamente el saldo neto de caja, lo que ayuda a tomar decisiones rápidas sobre la contratación de insumos.

### 8.2. Trello
*   **Definición:** Plataforma de gestión visual basada en el framework Kanban, donde las actividades del proyecto se representan mediante tarjetas móviles organizadas en columnas de estado.
*   **Para qué se usa:** Sirve para dar seguimiento operativo diario y coordinar las responsabilidades de los distintos equipos organizadores.
*   **Aplicación en el evento:** Permite que las tareas logísticas (como obtener permisos o comprar insumos) fluyan de forma transparente desde "Por Hacer" hasta "Completado", permitiendo que los coordinadores identifiquen cuellos de botella en la preparación de la carrera.

### 8.3. Microsoft Project
*   **Definición:** Software de gestión de proyectos que facilita el modelado de diagramas de Gantt, la definición de secuencias temporales lógicas y la estimación de la ruta crítica.
*   **Para qué se usa:** Sirve para garantizar que el proyecto se complete en la fecha límite establecida, evitando retrasos de tareas predecesoras esenciales.
*   **Aplicación en el evento:** Se define la secuencia lógica desde la contratación del proveedor RFID hasta la calibración final en meta, mostrando visualmente qué tareas retrasan el evento deportivo si no se completan a tiempo.

### 8.4. Tecnología RFID (Chips de Campo)
*   **Definición:** Identificación por Radiofrecuencia. Consiste en pequeños chips pasivos adheridos al dorsal de los atletas que se activan electromagnéticamente al pasar sobre antenas receptoras.
*   **Para qué se usa:** Se utiliza para la toma de tiempos individuales y la validación de marcas deportivas sin intervención humana.
*   **Aplicación en el evento:** Las antenas en el Malecón leen el ID del corredor al iniciar (KM 0), al retornar (KM 5) y al finalizar (KM 10), transmitiendo los datos vía LTE para reportar los tiempos instantáneamente a la app y pantallas.

---

## 9. GUÍA DE USO DE LA APLICACIÓN INTERACTIVA (SIMULADOR WEB)

Para verificar y probar cada una de las simulaciones descritas anteriormente, abre el archivo [**`simulador_evento.html`**](simulador_evento.html) en tu navegador web. Esta aplicación interactiva te dará acceso a:

1.  **Panel General:** Monitoreo en tiempo real y telemetría simulada del paso de corredores por los puntos de control del Malecón.
2.  **Simulador de Inscripciones:** Un formulario interactivo donde puedes añadir nuevos competidores en vivo y ver cómo se actualiza automáticamente el listado de participantes y los porcentajes universitarios.
3.  **Simulador de Trello:** Un tablero Kanban interactivo donde puedes mover tareas de logística usando las flechas de dirección de las tarjetas.
4.  **Gantt de MS Project:** Un cronograma interactivo donde puedes escribir nuevas duraciones para las tareas y ver cómo se ensanchan las barras y cambia el tiempo total de planificación.
5.  **Mapa del Malecón:** Un circuito interactivo animado donde, al presionar "Iniciar Simulación", verás a los corredores moverse por el trazado de la costa, activando las alertas RFID e interactuando con los drones y ambulancias de seguridad.
6.  **Simulador de Excel:** Una hoja de cálculo interactiva para editar los ingresos y costos y calcular el punto de equilibrio financiero.

---

## 10. CONCLUSIÓN

La carrera **"UNEV Smart Run 10K"** demuestra cómo la asignatura de **Tecnología Deportiva** capacita a los estudiantes en el uso sistemático de plataformas digitales para organizar eventos masivos de forma segura, económica y con precisión milimétrica. La integración de la app de seguimiento y los chips RFID, coordinados mediante MS Project, Trello y Excel, establecen un modelo de gestión vanguardista para la República Dominicana.
