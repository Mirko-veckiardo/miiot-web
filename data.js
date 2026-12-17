/* ============================================================================
 * MIIOT.COM.AR — Datos centralizados de Proyectos y Recursos de Robótica
 * Para agregar un proyecto, foto, video o recurso, solo editá este archivo.
 * ============================================================================ */

window.SITE_DATA = {
  profile: {
    name: "Mirko Veckiardo",
    title: "Ingeniero Electrónico — UTN FRBA",
    subtitle: "Sistemas Embebidos, Firmware (C/C++) & IoT",
    location: "CABA, Argentina",
    email: "mirko87@gmail.com",
    linkedin: "https://www.linkedin.com/in/mirko-veckiardo/",
    cvPdf: "assets/CV_Mirko_Veckiardo_2026.pdf",
  },

  projects: [
    {
      id: "rfid-dispenser",
      title: "Terminal Autónoma Dispenser RFID",
      client: "Proyecto Freelance · Sector Autoservicio (Detalles bajo confidencialidad)",
      badge: "Producción · 2026",
      categories: ["produccion", "iot"],
      cover: "assets/media/dispenser/01_frente_3_4.jpg",
      shortDesc:
        "Equipo autoservicio llave en mano basado en ESP32-S3 (ESP-IDF + FreeRTOS) para emisión, consulta y recarga de tarjetas RFID con gabinete a medida en Fusion 360, Cloud OTA y gestión remota.",
      highlights: [
        "Firmware modular en C sobre ESP-IDF + FreeRTOS (ESP32-S3 con PSRAM Octal) orientado a operación continua.",
        "Integración de mecanismo dispensador motorizado vía puerto serie industrial (RS-232), módulo lector/grabador RFID, validador de efectivo con filtrado EMI, interfaz gráfica embebida (LVGL sobre SPI DMA), almacenamiento local y reloj en tiempo real (I2C).",
        "Seguridad en hardware y transaccional: manejo cifrado de tarjetas RFID con verificación física post-escritura, monitoreo de gabinete, resguardo de operaciones en NVS ante cortes eléctricos y Bluetooth BLE con control de acceso por roles (ACL).",
        "Operación y monitoreo en producción: alertas y gestión remota, reportes cifrados por HTTPS, portal web embebido de configuración, auditoría local persistente y actualizaciones Cloud OTA con rollback automático.",
        "Diseño y modelado 3D a medida del gabinete y soportes internos en Fusion 360."
      ],
      specs: [
        { label: "MCU", value: "ESP32-S3 (16MB Flash / 8MB PSRAM)" },
        { label: "SDK / RTOS", value: "ESP-IDF · FreeRTOS · LVGL" },
        { label: "Buses", value: "RS-232 · UART · SPI DMA · I2C" },
        { label: "Conectividad", value: "Wi-Fi · HTTPS · BLE (ACL) · Cloud OTA" },
        { label: "Mecánica", value: "Gabinete y piezas 3D a medida (Fusion 360)" }
      ],
      tags: ["ESP32-S3", "C / ESP-IDF", "FreeRTOS", "LVGL", "RFID", "BLE ACL", "Cloud OTA", "Fusion 360"],
      images: [
        { src: "assets/media/dispenser/01_frente_3_4.jpg", caption: "Vista 3/4 de la terminal terminada con display frontal, botonera metálica, validador y boquilla." },
        { src: "assets/media/dispenser/05_pcb_esp32s3.jpg", caption: "Electrónica de control diseñada a medida basada en ESP32-S3 con interfaz serie industrial, RTC y control de potencia." },
        { src: "assets/media/dispenser/04_interior_subsistemas.jpg", caption: "Distribución interna de subsistemas electromecánicos, fuente de alimentación y cableado." },
        { src: "assets/media/dispenser/03_gabinete_abierto.jpg", caption: "Acceso lateral con cerradura para mantenimiento y recarga de insumos." },
        { src: "assets/media/dispenser/06_ui_bienvenida.jpg", caption: "Interfaz gráfica embebida en pantalla TFT 4\" con indicadores de estado en vivo." },
        { src: "assets/media/dispenser/08_ui_billete_6000.jpg", caption: "Flujo guiado en pantalla durante una operación de emisión de tarjeta." },
        { src: "assets/media/dispenser/09_ui_billete_15000.jpg", caption: "Validación de efectivo en tiempo real con feedback visual." },
        { src: "assets/media/dispenser/02_frente_completo.jpg", caption: "Frente completo con piezas y marcos diseñados en Fusion 360 e impresos en 3D." },
        { src: "assets/media/dispenser/07_ui_botones.jpg", caption: "Detalle de pantalla principal y botonera frontal numerada." }
      ],
      videos: [
        { src: "assets/media/dispenser/demo_dispenser.mp4", title: "Demo en vivo — Operación de la terminal autónoma" }
      ]
    },
    {
      id: "juancarlo-bot",
      title: "Juan Carlo Bot — Asistente de Voz Embebido con IA",
      client: "Proyecto Personal · Hardware + Edge AI",
      badge: "Edge AI · 2026",
      categories: ["edge-ai", "iot"],
      cover: "assets/media/juancarlo/01_juancarlo_frente.jpg",
      shortDesc:
        "Asistente de voz autónomo sobre ESP32-S3 con firmware dual-core en C (ESP-IDF/FreeRTOS), wake word local (ESP-SR), streaming bidireccional por WebSockets TLS con Gemini Live API y gabinete 3D con cámara acústica.",
      highlights: [
        "Arquitectura FreeRTOS dual-core en ESP32-S3R8 (16 MB Flash / 8 MB PSRAM Octal): Core 0 dedicado a UI táctil LVGL v9 y red TLS; Core 1 dedicado al pipeline de audio I2S full-duplex en tiempo real.",
        "Audio digital I2S: micrófono MEMS INMP441 (16 kHz) y amplificador MAX98357A (24 kHz) con límite de potencia por firmware y cámara acústica diseñada a medida.",
        "Detección local de palabra clave (\"juancarlo\") mediante ESP-SR MultiNet7 y conversación en tiempo real por WebSockets TLS (mbedTLS) contra Gemini Live API.",
        "Sensores ambientales I2C (SHT30 temperatura/humedad, BH1750 luminosidad), IMU 6 ejes QMI8658, monitoreo de batería Li-Ion 18650 (ADC), portal cautivo Wi-Fi y actualizaciones OTA.",
        "Puente en Python para control remoto de PC en Windows y recepción de notificaciones desde el entorno de desarrollo."
      ],
      specs: [
        { label: "MCU", value: "Waveshare ESP32-S3-Touch-LCD-2 (16MB / 8MB PSRAM)" },
        { label: "Firmware", value: "C · ESP-IDF · FreeRTOS Dual-Core · LVGL v9" },
        { label: "Audio & IA", value: "I2S (INMP441 + MAX98357A) · ESP-SR · WebSockets TLS" },
        { label: "Sensores", value: "SHT30 · BH1750 · IMU QMI8658 · ADC Batería" },
        { label: "Gabinete", value: "Chasis y cámara acústica en Fusion 360 (Impresión 3D)" }
      ],
      tags: ["ESP32-S3", "C / ESP-IDF", "FreeRTOS", "ESP-SR", "WebSockets TLS", "I2S Audio", "LVGL v9", "Python", "Fusion 360"],
      images: [
        { src: "assets/media/juancarlo/01_juancarlo_frente.jpg", caption: "Juan Carlo Bot funcionando: telemetría ambiental en vivo (28.1°C, 41% HR, 27 lx), batería y pantalla táctil." }
      ],
      videos: [
        { src: "assets/media/juancarlo/demo_01.mp4", title: "Demo 1 — Interacción por voz y pantalla" },
        { src: "assets/media/juancarlo/demo_02.mp4", title: "Demo 2 — Respuestas en tiempo real" },
        { src: "assets/media/juancarlo/demo_03.mp4", title: "Demo 3 — Funcionamiento completo" }
      ]
    },
    {
      id: "miiot-anmat",
      title: "MIIOT — Monitoreo IoT y Automatización Frigorífica",
      client: "Proyecto Final de Ingeniería Electrónica — UTN FRBA",
      badge: "IoT & Cloud AWS",
      categories: ["iot"],
      cover: null,
      placeholderIcon: "MIIOT",
      placeholderSub: "ESP32 · MQTT · AWS EC2 · KiCad PCB",
      shortDesc:
        "Sistema IoT de datalogger y control alternado de compresores para cámaras frigoríficas farmacéuticas (Normativa ANMAT 2069-18), con PCBs custom en KiCad, MQTT, AWS EC2 y dashboard de series temporales.",
      highlights: [
        "Diseño completo de hardware y PCBs en KiCad: unidad central ESP32-WROOM-32 con separación de planos GND mediante ferrite beads, aislamiento RF, sensado de corriente AC SCT-013, expansión GPIO 74HC595, respaldo Li-Ion 18650 y almacenamiento local redundante en MicroSD.",
        "Red inalámbrica de hasta 4 módulos sensores de temperatura con ATmega328P + BMP280/AHT10 + transceptores RF nRF24L01+ (2.4 GHz) y gabinetes diseñados e impresos en 3D.",
        "Ingesta de telemetría vía MQTT con reconexión automática y control anti-duplicados hacia servidor Ubuntu en AWS EC2, dominio en Route 53 y base de datos SQL (MariaDB / MySQL).",
        "Dashboard web en Python (Flask, SQLAlchemy, Pandas y Plotly) con autenticación SHA-256, visualización histórica de series temporales con zoom y bot de alarmas 24/7 en Telegram."
      ],
      specs: [
        { label: "Hardware", value: "ESP32-WROOM-32 + ATmega328P + nRF24L01+ (PCBs KiCad)" },
        { label: "Normativa", value: "ANMAT Disposición 2069-18 (2°C – 8°C)" },
        { label: "Protocolos", value: "MQTT · RF 2.4 GHz · SPI · I2C · Telegram API" },
        { label: "Cloud & Datos", value: "AWS EC2 (Ubuntu) · Route 53 · SQL / MariaDB" },
        { label: "Web & Analítica", value: "Python · Flask · Pandas · Plotly · SQLAlchemy" }
      ],
      tags: ["C / C++", "ESP32", "MQTT", "AWS EC2", "SQL / MariaDB", "Python / Flask", "KiCad PCB", "RF nRF24L01+"],
      images: [],
      videos: []
    },
    {
      id: "robotica-competencia",
      title: "Robótica Autónoma — Velocista y Mini Sumo",
      client: "Proyectos Personales · Competencia",
      badge: "Robótica · C/C++",
      categories: ["robotica"],
      cover: null,
      placeholderIcon: "ROBOTS",
      placeholderSub: "Velocista · Mini Sumo · Control en Tiempo Real",
      shortDesc:
        "Desarrollo electromecánico, electrónica de potencia y firmware de control en tiempo real en C/C++ para robots autónomos de competencia en categorías Velocista (seguidor de línea) y Mini Sumo.",
      highlights: [
        "Robot Velocista: diseño de chasis liviano en Fusion 360 (impresión 3D), arreglo de sensores infrarrojos de lectura rápida, etapa de potencia para motores DC y lazo de control de trayectoria en C/C++.",
        "Robot Mini Sumo autónomo: integración de sensores de oponente y detección de borde de tatami, etapa de tracción y máquina de estados en tiempo real respetando restricciones estrictas de peso y dimensiones.",
        "Base práctica para los recursos abiertos (pistas, código y diseños 3D) disponibles en la pestaña de Recursos de Robótica."
      ],
      specs: [
        { label: "Categorías", value: "Seguidor de Línea Velocista · Mini Sumo Autónomo" },
        { label: "Firmware", value: "C / C++ embebido · Control en tiempo real" },
        { label: "Sensores", value: "Arreglos IR · Sensores de distancia / línea" },
        { label: "Mecánica", value: "Chasis y soportes en Fusion 360 (Impresión 3D)" }
      ],
      tags: ["C / C++", "Control PID", "Sensores IR", "Electrónica de Potencia", "Fusion 360", "Impresión 3D"],
      images: [],
      videos: []
    }
  ],

  /* ==========================================================================
   * RECURSOS DE ROBÓTICA (Programas, Pistas, Diseños 3D / PCB)
   * Cuando subas un archivo a web/assets/recursos/, cambiá `url` y `status: "ready"`.
   * ========================================================================== */
  roboticsResources: [
    {
      id: "res-pid-velocista",
      category: "programas",
      categoryLabel: "Programas / Firmware",
      title: "Firmware Base PID para Robot Velocista (C/C++)",
      format: "C / C++ · PlatformIO",
      description:
        "Estructura modular de lectura de barra de sensores IR, calibración automática en pista y lazo PID para motores DC con control PWM.",
      status: "soon",
      url: ""
    },
    {
      id: "res-minisumo-fsm",
      category: "programas",
      categoryLabel: "Programas / Firmware",
      title: "Máquina de Estados para Mini Sumo Autónomo",
      format: "C / C++",
      description:
        "Esqueleto de estrategias de búsqueda, ataque, evasión de borde blanco y espera reglamentaria de 5 segundos.",
      status: "soon",
      url: ""
    },
    {
      id: "res-esp32-mqtt-lora",
      category: "programas",
      categoryLabel: "Programas / Firmware",
      title: "Plantilla ESP32 con MQTT, LoRa y Firebase",
      format: "PlatformIO / Arduino",
      description:
        "Ejemplos didácticos usados en clases de IoT para telemetría con ESP32, reconexión automática y envío estructurado de datos.",
      status: "soon",
      url: ""
    },
    {
      id: "res-pista-velocista",
      category: "pistas",
      categoryLabel: "Pistas",
      title: "Pistas de Velocista listas para imprimir (Lona / A4)",
      format: "PDF / DXF · Escala 1:1",
      description:
        "Circuitos con rectas rápidas, curvas cerradas y chicanas para entrenar y ajustar constantes Kp, Ki y Kd del seguidor de línea.",
      status: "soon",
      url: ""
    },
    {
      id: "res-tatami-minisumo",
      category: "pistas",
      categoryLabel: "Pistas",
      title: "Tatami Reglamentario Mini Sumo (77 cm)",
      format: "PDF / DXF · Escala 1:1",
      description:
        "Plantilla de dojo Mini Sumo con borde blanco reglamentario y marcas de inicio lista para plotter o impresión en vinilo.",
      status: "soon",
      url: ""
    },
    {
      id: "res-chasis-3d",
      category: "disenos",
      categoryLabel: "Diseños 3D & PCB",
      title: "Chasis y Soportes 3D — Velocista y Mini Sumo",
      format: "STL / STEP · Fusion 360",
      description:
        "Piezas listas para impresión 3D (PLA/PETG): chasis, soportes de micromotores N20, porta-sensores IR y palas frontales.",
      status: "soon",
      url: ""
    }
  ]
};
