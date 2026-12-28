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
      coverPos: "center 52%",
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
      cover: "assets/media/miiot/01_central_frente.jpg",
      coverPos: "center 50%",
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
      images: [
        { src: "assets/media/miiot/01_central_frente.jpg", caption: "Unidad central MIIOT terminada: display OLED, LEDs de estado de sensores/keep-alive, pulsadores de control y salidas para compresores 1 y 2." },
        { src: "assets/media/miiot/05_pruebas_sensores_corriente.jpg", caption: "Prueba funcional en vivo con OLED activo y ambos sensores de corriente AC no invasivos SCT-013 conectados a la carga." },
        { src: "assets/media/miiot/04_pcbs_kicad_custom.jpg", caption: "PCBs diseñadas a medida en KiCad: placa principal con ESP32-WROOM-32 y placa del nodo sensor inalámbrico." },
        { src: "assets/media/miiot/03_central_interior_bateria.jpg", caption: "Interior de la unidad central: PCB custom, expansión GPIO 74HC595, ranura MicroSD de respaldo y batería Li-Ion 18650." },
        { src: "assets/media/miiot/02_central_3_4.jpg", caption: "Vista 3/4 de la central mostrando bornera de sensor de puerta (PTA) y conectores para sensores de corriente." },
        { src: "assets/media/miiot/06_nodo_sensor_interior.jpg", caption: "Interior de un nodo sensor inalámbrico: ATmega328P, sensor digital de temperatura, módulo RF nRF24L01+ y DIP switch de ID." },
        { src: "assets/media/miiot/07_nodo_sensor_3_4.jpg", caption: "Vista 3/4 del nodo sensor dentro de su gabinete impreso en 3D con alimentación USB-B." },
        { src: "assets/media/miiot/08_nodos_gabinetes_3d.jpg", caption: "Gabinetes de nodos sensores impresos en 3D con rejillas de ventilación para medición térmica precisa." },
        { src: "assets/media/miiot/09_nodo_tapa_deslizable.jpg", caption: "Detalle de cierre de gabinete con tapa deslizable y tornillo único de fijación para mantenimiento rápido." }
      ],
      videos: []
    },
    {
      id: "robotica-competencia",
      title: "Robótica Autónoma — Velocista y Mini Sumo",
      client: "Proyectos Personales · Competencia",
      badge: "Robótica · C/C++",
      categories: ["robotica"],
      cover: "assets/media/robotica/01_velocista_estudio.jpg",
      coverPos: "center 52%",
      shortDesc:
        "Desarrollo integral de robots autónomos de competencia: seguidor de línea Velocista con PCB estructural a medida e IMU, y robot Mini Sumo con chasis 3D, lastre calibrado y control en tiempo real en C/C++.",
      highlights: [
        "Robot Velocista: diseño de PCB estructural propia que integra barra frontal curva de sensores IR con multiplexor analógico, unidad inercial (IMU MPU6050), driver puente H (TB6612FNG), regulación DC-DC, soportes impresos en 3D y neumáticos de alta adherencia.",
        "Robot Mini Sumo autónomo: evolución de chasis en Fusion 360 (v1 a v2) con pala frontal, sensores frontales/laterales de oponente y línea, placas de lastre calibradas y máquina de estados en C/C++ bajo restricciones reglamentarias de peso y tamaño.",
        "Diseño y construcción de pista modular reglamentaria en 8 con puente central cortada por láser en MDF de 5,5 mm (disponible para descarga abierta en Recursos de Robótica)."
      ],
      specs: [
        { label: "Categorías", value: "Velocista (Seguidor de Línea) · Mini Sumo Autónomo" },
        { label: "Firmware", value: "C / C++ embebido · Control PID y Máquina de Estados" },
        { label: "Sensores & Potencia", value: "Barra IR + Mux · IMU MPU6050 · Sensores Oponente · TB6612FNG" },
        { label: "Estructura", value: "PCB estructural custom + Chasis 3D (Fusion 360)" }
      ],
      tags: ["C / C++", "PCB Estructural", "Control PID", "IMU MPU6050", "Sensores IR", "Fusion 360", "Impresión 3D"],
      images: [
        { src: "assets/media/robotica/01_velocista_estudio.jpg", caption: "Robot Velocista: PCB estructural diseñada a medida con barra curva de sensores IR, multiplexor, IMU MPU6050, driver TB6612FNG y neumáticos de alta tracción." },
        { src: "assets/media/robotica/02_velocista_en_pista.jpg", caption: "Robot Velocista sobre pista reglamentaria durante pruebas de calibración y lazo de control." },
        { src: "assets/media/robotica/03_minisumo_frente.jpg", caption: "Robot Mini Sumo autónomo (v2): chasis impreso en 3D con pala frontal, 3 sensores frontales y electrónica compacta." },
        { src: "assets/media/robotica/04_minisumo_lastre_detalle.jpg", caption: "Detalle constructivo del Mini Sumo: placas de lastre calibradas sobre el eje, etapa de potencia con disipador y ruedas de silicona." },
        { src: "assets/media/robotica/05_minisumo_v1_azul.jpg", caption: "Primera versión (v1) del Mini Sumo con chasis azul impreso en 3D." },
        { src: "assets/media/robotica/06_pista_velocista_mdf.jpg", caption: "Pista modular reglamentaria en 8 con puente central cortada en MDF de 5,5 mm." }
      ],
      videos: []
    }
  ],

  /* ==========================================================================
   * RECURSOS DE ROBÓTICA (Programas, Pistas, Diseños 3D / PCB)
   * ========================================================================== */
  roboticsResources: [
    {
      id: "res-simulador-velocista",
      category: "programas",
      categoryLabel: "Simulador Interactivo",
      title: "Simulador Educativo de Velocista PID / QTR",
      format: "Web App · HTML5 Canvas · Tiempo Real",
      image: "assets/media/robotica/02_velocista_en_pista.jpg",
      description:
        "Simulador online en tiempo real con 3 circuitos, barra de sensores QTR configurable, física diferencial acoplada al chasis, caída de batería LiPo, osciloscopio e(t)/u(t), código PID editable, 3 laboratorios de clase y exportación CSV/JSON.",
      status: "ready",
      isLink: true,
      downloadLabel: "Abrir Simulador Online",
      url: "simulador/"
    },
    {
      id: "res-pista-velocista-lnr",
      category: "pistas",
      categoryLabel: "Pistas · Corte Láser",
      title: "Pista Modular en 8 con Puente para Velocistas (LNR)",
      format: "16 DXF · MDF 5,5 mm · Escala 1:1",
      image: "assets/media/robotica/06_pista_velocista_mdf.jpg",
      description:
        "Circuito modular reglamentario (2,64 × 2,64 m, ancho 40 cm, puente con rampas de 13° y encastres fuera de la trayectoria IR). Incluye rack vertical reforzado de guardado, ménsula de pared para colgar el puente y guía completa de armado y pintura.",
      status: "ready",
      downloadLabel: "Descargar DXF + Guía (.zip)",
      url: "assets/recursos/pista_velocista_lnr_mdf_dxf.zip",
      guideHtml: `
        <div class="modal-section-title">Características reglamentarias (LNR Carreras)</div>
        <ul class="exp-list" style="margin-bottom:14px;">
          <li><strong>Medidas:</strong> Ancho de pista 400 mm, radio de curva 350 mm al centro, 2 líneas guía de 20 mm separadas 180 mm + marcas de curva grabadas a láser.</li>
          <li><strong>Puente central:</strong> 110 mm de luz libre real y rampas suaves de 13° (máx. reglamentario 20°).</li>
          <li><strong>100% modular:</strong> Encastre hermafrodita a ±155 mm (fuera de las líneas para no afectar los sensores IR). Permite armar circuito en 8 (2,64 × 2,64 m), óvalos, circuitos en S o rectas de ajuste PID.</li>
          <li><strong>Guardado compacto:</strong> Incluye planos DXF de rack vertical con varillas M6 (41 × 21 × 27 cm) y ménsula única de pared para colgar el puente armado.</li>
        </ul>
        <div class="modal-section-title">Resumen de materiales y pintura</div>
        <ul class="exp-list">
          <li><strong>Corte láser:</strong> ~15 planchas de MDF de 5,5 mm (59 × 89 cm). Capa Negra = Corte pasante; Capa Roja = Grabado suave de guías.</li>
          <li><strong>Ferretería:</strong> Cola vinílica, 4 varillas roscadas M6 × 430 mm con tuercas/arandelas (rack) y 4 tirafondos con tarugos del 8 (ménsula).</li>
          <li><strong>Pintura sin sangrado:</strong> 2 manos de fondo blanco mate, enmascarado de guías con cinta aisladora de 19 mm, sellado fino en blanco sobre bordes de cinta y 2 manos de negro mate antirreflejo (pintura pizarrón). El ZIP incluye el tutorial paso a paso completo (<code>GUIA_ARMADO_Y_MATERIALES.md</code>).</li>
        </ul>
      `
    },
    {
      id: "res-pista-laberinto-ort",
      category: "pistas",
      categoryLabel: "Pistas · Corte Láser",
      title: "Pista Modular de Laberinto en MDF",
      format: "DXF + SolidWorks (.SLDDRW)",
      image: "assets/media/robotica/07_laberinto_blueprint.svg",
      description:
        "Planos completos listos para corte láser en MDF de pista de competencia categoría Laberinto: incluye archivos vectoriales DXF (Base, Paredes y Tapas) y dibujos originales en SolidWorks.",
      credit: "Créditos: Diseñada por un ex alumno del Club de Robótica de ORT Argentina (CDR).",
      status: "ready",
      downloadLabel: "Descargar DXF + SolidWorks (.zip)",
      url: "assets/recursos/pista_laberinto_mdf_ort.zip"
    },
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
      title: "Chasis 3D y PCB Estructural — Velocista y Mini Sumo",
      format: "STL / STEP / KiCad",
      description:
        "Piezas listas para impresión 3D y diseño electrónico de soporte para micromotores, porta-sensores y palas frontales.",
      status: "soon",
      url: ""
    }
  ]
};
