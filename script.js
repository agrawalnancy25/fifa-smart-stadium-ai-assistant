/**
 * FIFA Smart Stadium AI Assistant - Core JavaScript Implementation
 * Hack2Skill PromptWars Challenge Ready
 * Fully Client-Side, Responsive & Multilingual with Interactive SVG Navigation, Heatmap & Web Audio Alarms
 */

// Multilingual Translation Dictionary
const translations = {
  en: {
    // Hero Section
    hero_title: "🏟️ FIFA Smart Stadium",
    hero_subtitle: "AI-Powered Stadium Assistant",
    hero_desc: "Experience the future of match-days at Lusail Iconic Stadium. Real-time crowd dynamics, intuitive interactive navigation, multi-language support, and smart accessibility integrations.",
    get_started: "Enter Match Dashboard",
    stats_attendees: "78,430 / 80,000",
    stats_attendees_label: "Live Attendance",
    stats_gates: "Optimal",
    stats_gates_label: "Gate Status",
    stats_security: "Maximum",
    stats_security_label: "Security Level",
    stats_temp: "24°C",
    stats_temp_label: "Match Temp",

    // Chatbot Section
    chat_header_title: "AI Stadium Assistant",
    chat_header_status: "Online • Live Assistance",
    chat_placeholder: "Type a stadium question (e.g. Where is Gate 5?)...",
    chat_send: "Send",
    chat_welcome: "Welcome to Lusail Stadium! I am your AI Assistant. Click any quick-action inquiry below or ask me anything about your seating block, facilities, parking, or accessibility routes.",
    
    // Quick Actions
    q_gate5: "Where is Gate 5?",
    q_seat: "How do I reach my seat?",
    q_parking: "Where is Parking?",
    q_washroom: "Nearest Washroom?",
    q_medical: "Medical Emergency",
    q_lost: "Lost and Found",
    q_food: "Food Court",
    q_security: "Security Help",
    q_timing: "Match Timing",
    q_ticket: "Ticket Help",

    // Navigation Section
    nav_title: "🗺️ Smart Stadium Navigation",
    nav_subtitle: "Interactive Architectural Blueprint",
    nav_instructions: "Select any zone on the stadium blueprint below to view precise entry status, waiting times, directions, and nearby amenities.",
    nav_zone_info: "Zone Information",
    nav_select_prompt: "Click any stadium gate, block, or facility on the interactive map to inspect real-time metrics and routing assistance.",

    // Crowd Heatmap
    heatmap_title: "🟢 Live Crowd Heatmap",
    heatmap_subtitle: "Real-time Stadium Density & Metrics",
    heatmap_all: "All Zones",
    heatmap_gates: "Gates",
    heatmap_seating: "Seating",
    heatmap_services: "Services",
    heatmap_low: "Low Density",
    heatmap_medium: "Moderate",
    heatmap_high: "High Congestion",

    // Emergency Center
    emerg_title: "🚨 Emergency & Response Center",
    emerg_subtitle: "Instant Stadium Safety Actions",
    emerg_ambulance: "Medical / Ambulance",
    emerg_police: "Stadium Security Force",
    emerg_fire: "Fire Emergency Command",
    emerg_desk: "Lost & Found / Help Desk",
    emerg_btn: "🚨 INITIATE EMERGENCY SOS SIGNAL",
    emerg_modal_title: "🚨 EMERGENCY SOS ACTIVE",
    emerg_modal_desc: "Your GPS coordinates and Seating Block have been securely transmitted to the Lusail Command Center. First responders are en route.",
    emerg_modal_block: "Seat / Current Area",
    emerg_modal_type: "Emergency Category",
    emerg_modal_submit: "Broadcast SOS Alert",
    emerg_modal_cancel: "Cancel Alarm",

    // Accessibility
    access_title: "♿ Accessibility & Inclusive Services",
    access_subtitle: "Equal Access Match-Day Features",
    access_wheelchair: "Wheelchair Paths Highlighted",
    access_elevators: "Priority Elevator Locator",
    access_washrooms: "Accessible Washrooms Active",
    access_audio: "Audio Navigation Guide",
    access_large_text: "Large Text Mode (120%)",
    access_audio_play: "Play Audio Updates",
    access_audio_stop: "Stop Audio",

    // Live Match Dashboard
    match_title: "⚽ Match Live Dashboard",
    match_desc: "Quarter Finals • Lusail Iconic Stadium",
    match_status: "LIVE - 2nd Half",
    match_time_utc: "Match Time",
    match_timeline_title: "Timeline & Highlights",

    // Weather Widget
    weather_title: "☀️ Match Day Weather",
    weather_wind: "Wind Speed",
    weather_humidity: "Humidity",
    weather_sky: "Clear Sky",

    // Smart AI Recommendations
    rec_title: "⚡ Smart AI Recommendations",
    rec_desc: "Real-time automated crowd balancing alerts",

    // Footer
    footer_about: "Lusail Stadium Smart Assistant is a futuristic, accessible interface created for high-density smart-city integrations. Powered by advanced client-side telemetry.",
    footer_support: "Support Hotline: Block A Command Desk • Gate 2 Emergency Response Room",
    footer_privacy: "Privacy Notice: No personal telemetry is stored outside the active session.",
    footer_credits: "Hack2Skill PromptWars Challenge - Submission Ready"
  },
  hi: {
    // Hero Section
    hero_title: "🏟️ फीफा स्मार्ट स्टेडियम",
    hero_subtitle: "एआई-संचालित स्टेडियम सहायक",
    hero_desc: "लुसैल आइकॉनिक स्टेडियम में मैच-डे के भविष्य का अनुभव करें। वास्तविक समय में भीड़, इंटरैक्टिव नेविगेशन, बहु-भाषी सहायता और सुलभता एकीकरण।",
    get_started: "मैच डैशबोर्ड दर्ज करें",
    stats_attendees: "78,430 / 80,000",
    stats_attendees_label: "लाइव दर्शक",
    stats_gates: "इष्टतम",
    stats_gates_label: "गेट की स्थिति",
    stats_security: "अधिकतम",
    stats_security_label: "सुरक्षा स्तर",
    stats_temp: "24°C",
    stats_temp_label: "मैच का तापमान",

    // Chatbot Section
    chat_header_title: "एआई स्टेडियम सहायक",
    chat_header_status: "ऑनलाइन • लाइव सहायता",
    chat_placeholder: "स्टेडियम से जुड़ा प्रश्न पूछें (जैसे: गेट 5 कहाँ है?)...",
    chat_send: "भेजें",
    chat_welcome: "लुसैल स्टेडियम में आपका स्वागत है! मैं आपका एआई सहायक हूँ। नीचे दिए गए किसी भी प्रश्न पर क्लिक करें या अपनी सीट, पार्किंग, शौचालय या सुलभता के बारे में कुछ भी पूछें।",
    
    // Quick Actions
    q_gate5: "गेट 5 कहाँ है?",
    q_seat: "मैं अपनी सीट पर कैसे पहुँचूँ?",
    q_parking: "पार्किंग कहाँ है?",
    q_washroom: "निकटतम शौचालय?",
    q_medical: "चिकित्सा आपातकाल",
    q_lost: "खोया और पाया",
    q_food: "फूड कोर्ट",
    q_security: "सुरक्षा सहायता",
    q_timing: "मैच का समय",
    q_ticket: "टिकट सहायता",

    // Navigation Section
    nav_title: "🗺️ स्मार्ट स्टेडियम नेविगेशन",
    nav_subtitle: "इंटरैक्टिव वास्तुकला खाका",
    nav_instructions: "प्रवेश स्थिति, प्रतीक्षा समय, दिशा-निर्देश और निकटतम सुविधाओं को देखने के लिए स्टेडियम के किसी भी क्षेत्र पर क्लिक करें।",
    nav_zone_info: "क्षेत्र की जानकारी",
    nav_select_prompt: "वास्तविक समय की स्थिति और मार्ग मार्गदर्शन के लिए स्टेडियम के किसी भी गेट, ब्लॉक या सुविधा पर क्लिक करें।",

    // Crowd Heatmap
    heatmap_title: "🟢 लाइव भीड़ हीटमैप",
    heatmap_subtitle: "स्टेडियम की लाइव भीड़ का विवरण",
    heatmap_all: "सभी क्षेत्र",
    heatmap_gates: "प्रवेश द्वार",
    heatmap_seating: "दर्शक दीर्घा",
    heatmap_services: "सेवाएं",
    heatmap_low: "कम भीड़",
    heatmap_medium: "मध्यम भीड़",
    heatmap_high: "अत्यधिक भीड़",

    // Emergency Center
    emerg_title: "🚨 आपातकालीन एवं सुरक्षा केंद्र",
    emerg_subtitle: "तत्काल स्टेडियम सुरक्षा कार्रवाई",
    emerg_ambulance: "चिकित्सा / एम्बुलेंस",
    emerg_police: "स्टेडियम सुरक्षा बल",
    emerg_fire: "अग्निशमन आपातकाल",
    emerg_desk: "खोया-पाया / सहायता डेस्क",
    emerg_btn: "🚨 आपातकालीन एसओएस सिग्नल शुरू करें",
    emerg_modal_title: "🚨 आपातकालीन एसओएस सक्रिय",
    emerg_modal_desc: "आपके जीपीएस निर्देशांक और सीट ब्लॉक को सुरक्षित रूप से कमांड सेंटर में भेज दिया गया है। आपातकालीन दल मार्ग में है।",
    emerg_modal_block: "सीट / वर्तमान क्षेत्र",
    emerg_modal_type: "आपातकाल की श्रेणी",
    emerg_modal_submit: "एसओएस अलर्ट प्रसारित करें",
    emerg_modal_cancel: "अलार्म रद्द करें",

    // Accessibility
    access_title: "♿ सुलभता एवं समावेशी सेवाएं",
    access_subtitle: "समान अधिकार मैच-डे सुविधाएं",
    access_wheelchair: "व्हीलचेयर मार्ग हाइलाइट",
    access_elevators: "प्राथमिकता लिफ्ट लोकेटर",
    access_washrooms: "सुलभ शौचालय सक्रिय",
    access_audio: "ऑडियो नेविगेशन गाइड",
    access_large_text: "बड़ा टेक्स्ट मोड (120%)",
    access_audio_play: "ऑडियो समाचार सुनें",
    access_audio_stop: "ऑडियो रोकें",

    // Live Match Dashboard
    match_title: "⚽ मैच लाइव डैशबोर्ड",
    match_desc: "क्वार्टर फाइनल • लुसैल आइकॉनिक स्टेडियम",
    match_status: "लाइव - दूसरा हाफ",
    match_time_utc: "मैच का समय",
    match_timeline_title: "टाइमलाइन और हाइलाइट्स",

    // Weather Widget
    weather_title: "☀️ मैच के दिन का मौसम",
    weather_wind: "हवा की गति",
    weather_humidity: "आर्द्रता",
    weather_sky: "साफ आसमान",

    // Smart AI Recommendations
    rec_title: "⚡ स्मार्ट एआई सिफारिशें",
    rec_desc: "वास्तविक समय में भीड़ प्रबंधन चेतावनियाँ",

    // Footer
    footer_about: "लुसैल स्टेडियम स्मार्ट सहायक एक भविष्यवादी, सुलभ इंटरफ़ेस है जो स्मार्ट-सिटी सुरक्षा और सुविधा एकीकरण के लिए बनाया गया है।",
    footer_support: "सहायता हॉटलाइन: ब्लॉक ए कमांड डेस्क • गेट 2 आपातकालीन कक्ष",
    footer_privacy: "गोपनीयता सूचना: सत्र के बाहर कोई व्यक्तिगत डेटा एकत्र नहीं किया जाता है।",
    footer_credits: "हैकेटूस्किल प्रॉम्प्टवार्स चैलेंज - सबमिशन हेतु तैयार"
  },
  es: {
    // Hero Section
    hero_title: "🏟️ Estadio Inteligente FIFA",
    hero_subtitle: "Asistente de Estadio con IA",
    hero_desc: "Experimente el futuro de los días de partido en el Estadio Icónico de Lusail. Dinámica de multitudes en tiempo real, navegación interactiva e integraciones inteligentes de accesibilidad.",
    get_started: "Entrar al Panel de Control",
    stats_attendees: "78.430 / 80.000",
    stats_attendees_label: "Asistencia en Vivo",
    stats_gates: "Óptimo",
    stats_gates_label: "Estado de Puertas",
    stats_security: "Máximo",
    stats_security_label: "Nivel de Seguridad",
    stats_temp: "24°C",
    stats_temp_label: "Temp. del Partido",

    // Chatbot Section
    chat_header_title: "Asistente de Estadio IA",
    chat_header_status: "En línea • Asistencia en Vivo",
    chat_placeholder: "Pregunte sobre el estadio (ej. ¿Dónde está la Puerta 5?)...",
    chat_send: "Enviar",
    chat_welcome: "¡Bienvenido al Estadio Lusail! Soy su asistente de IA. Haga clic en cualquiera de las consultas rápidas a continuación o pregúnteme sobre su asiento, estacionamiento o accesibilidad.",
    
    // Quick Actions
    q_gate5: "¿Dónde está la Puerta 5?",
    q_seat: "¿Cómo llego a mi asiento?",
    q_parking: "¿Dónde está el Estacionamiento?",
    q_washroom: "¿Baño más cercano?",
    q_medical: "Emergencia Médica",
    q_lost: "Objetos Perdidos",
    q_food: "Área de Comidas",
    q_security: "Ayuda de Seguridad",
    q_timing: "Horario del Partido",
    q_ticket: "Ayuda de Entradas",

    // Navigation Section
    nav_title: "🗺️ Navegación Inteligente",
    nav_subtitle: "Plano Arquitectónico Interactivo",
    nav_instructions: "Seleccione cualquier zona en el plano del estadio para ver el estado de entrada, tiempos de espera, direcciones y servicios cercanos.",
    nav_zone_info: "Información de Zona",
    nav_select_prompt: "Haga clic en cualquier puerta, bloque o servicio en el mapa interactivo para inspeccionar métricas en tiempo real.",

    // Crowd Heatmap
    heatmap_title: "🟢 Mapa de Calor de Multitudes",
    heatmap_subtitle: "Densidad y Métricas de Estadio en Vivo",
    heatmap_all: "Todas las Zonas",
    heatmap_gates: "Puertas",
    heatmap_seating: "Asientos",
    heatmap_services: "Servicios",
    heatmap_low: "Baja Densidad",
    heatmap_medium: "Moderado",
    heatmap_high: "Congestión Alta",

    // Emergency Center
    emerg_title: "🚨 Centro de Emergencias y Respuesta",
    emerg_subtitle: "Acciones Inmediatas de Seguridad",
    emerg_ambulance: "Médico / Ambulancia",
    emerg_police: "Fuerzas de Seguridad",
    emerg_fire: "Comando de Bomberos",
    emerg_desk: "Objetos Perdidos / Ayuda",
    emerg_btn: "🚨 INICIAR SEÑAL DE SOS DE EMERGENCIA",
    emerg_modal_title: "🚨 SOS DE EMERGENCIA ACTIVO",
    emerg_modal_desc: "Sus coordenadas de GPS y Bloque de Asientos han sido transmitidos de forma segura al Centro de Control de Lusail. El equipo de respuesta está en camino.",
    emerg_modal_block: "Asiento / Área Actual",
    emerg_modal_type: "Categoría de Emergencia",
    emerg_modal_submit: "Transmitir Alerta SOS",
    emerg_modal_cancel: "Cancelar Alarma",

    // Accessibility
    access_title: "♿ Accesibilidad y Servicios Inclusivos",
    access_subtitle: "Características de Igualdad de Acceso",
    access_wheelchair: "Rutas de Silla de Ruedas Activas",
    access_elevators: "Localizador de Ascensores",
    access_washrooms: "Baños Accesibles Activos",
    access_audio: "Guía de Navegación por Audio",
    access_large_text: "Modo Texto Grande (120%)",
    access_audio_play: "Reproducir Audio",
    access_audio_stop: "Detener Audio",

    // Live Match Dashboard
    match_title: "⚽ Panel del Partido en Vivo",
    match_desc: "Cuartos de Final • Estadio Icónico de Lusail",
    match_status: "EN VIVO - 2º Tiempo",
    match_time_utc: "Tiempo de Juego",
    match_timeline_title: "Línea de Tiempo y Destacados",

    // Weather Widget
    weather_title: "☀️ Clima de Partido",
    weather_wind: "Viento",
    weather_humidity: "Humedad",
    weather_sky: "Cielo Despejado",

    // Smart AI Recommendations
    rec_title: "⚡ Recomendaciones IA Inteligentes",
    rec_desc: "Alertas automatizadas de flujo de multitud",

    // Footer
    footer_about: "Asistente de Estadio Inteligente Lusail es una interfaz del futuro diseñada para integraciones inteligentes de alta seguridad.",
    footer_support: "Línea Directa: Comando Bloque A • Puerta 2 Sala de Emergencias",
    footer_privacy: "Aviso de Privacidad: No se guardan datos de telemetría personal fuera de la sesión.",
    footer_credits: "Hack2Skill PromptWars Challenge - Listo para Entrega"
  }
};

// Chatbot Predefined Responses Database
const chatAnswers = {
  en: {
    gate5: "🏟️ **Gate 5 Guidance:** Located in the North-East sector of Lusail Stadium. Direct access to Seating Blocks B and C. Waiting time is currently 2 minutes (Clear flow). Recommend entry route via Tram Station North.",
    seat: "🛋️ **Seat Navigation:** Lusail Stadium is divided into 4 main color-coded Blocks: Green (Block A), Blue (Block B), Orange (Block C), and Yellow (Block D). Locate the alphanumeric code on your ticket (e.g., A-14-102). Follow the glowing green LED guides in the corridors.",
    parking: "🚗 **Parking Logistics:** Parking Lot A (VIP & Premium) is currently 98% FULL. Please redirect to Parking Lot B (General Public) which has 420 empty slots. Charging terminals for EVs are available at Row 4.",
    washroom: "🚻 **Nearest Restroom:** Sanitized restrooms are located behind Seating Block B, next to concession stall 12. Handicap-accessible facilities are equipped with emergency alarm pull-cords.",
    medical: "🚑 **Immediate Medical Support:** First Aid station is located at Level 1, Concourse Zone C. Emergency response medics are stationed at every main exit. If you are at your seat, remain calm and dial +974-5555-2026 or click our emergency SOS button.",
    lost: "🎒 **Lost & Found Command:** Please report lost items to the Central Help Desk near Gate 1. Handed-in items are logged in real-time. Contact: support@lusailstadium.qa.",
    food: "🍔 **Gastronomy & Food Court:** The main Food Court is on Level 2, Zone B. Features international cuisine, vegan options, and dynamic queue wait-times. Order via mobile to collect immediately at Lane 3.",
    security: "🛡️ **Security Assistance:** FIFA Security Officers in neon yellow vests are positioned every 15 meters. Security Headquarters is situated inside Concourse Zone A.",
    timing: "⏱️ **Match Timing:** Kick-off took place at 18:00 Local Time. Current game time is 2nd Half (64'). Halftime show completed. Stadium gates will remain open until 1 hour post-match.",
    ticket: "🎟️ **Ticketing Help desk:** Mobile ticketing inquiries can be processed at the Ticketing Resolution Cabins near Gate 2. Please ensure your smartphone screen brightness is set to maximum at the scanning turnstiles.",
    default: "🤖 **AI Intelligence:** I'm on standby! You can ask about gates, seats, food, emergency, accessibility routes, or match details. Try typing: 'Where is Seating Block B?' or 'How is Parking A?'"
  },
  hi: {
    gate5: "🏟️ **गेट 5 मार्गदर्शन:** लुसैल स्टेडियम के उत्तर-पूर्वी क्षेत्र में स्थित है। दर्शक दीर्घा ब्लॉक बी और सी के लिए सीधा प्रवेश। प्रतीक्षा समय वर्तमान में 2 मिनट (बिल्कुल खाली) है। ट्राम स्टेशन नॉर्थ के माध्यम से प्रवेश की सलाह दी जाती है।",
    seat: "🛋️ **सीट मार्गदर्शन:** लुसैल स्टेडियम को 4 रंग-कोडित ब्लॉकों में विभाजित किया गया है: हरा (ब्लॉक ए), नीला (ब्लॉक बी), नारंगी (ब्लॉक सी), और पीला (ब्लॉक डी)। अपने टिकट पर कोड ढूंढें (जैसे, ए-14-102)। गलियारों में चमकते हरे एलईडी गाइड का पालन करें।",
    parking: "🚗 **पार्किंग व्यवस्था:** पार्किंग स्थल ए (वीआईपी और प्रीमियम) वर्तमान में 98% भरा हुआ है। कृपया पार्किंग स्थल बी (आम जनता) की ओर जाएं जिसमें 420 स्लॉट खाली हैं। ईवी चार्जिंग टर्मिनल रो 4 पर उपलब्ध हैं।",
    washroom: "🚻 **निकटतम शौचालय:** स्वच्छ शौचालय दर्शक दीर्घा ब्लॉक बी के पीछे, फूड स्टाल 12 के पास स्थित हैं। विकलांग-अनुकूल शौचालय आपातकालीन अलार्म पुल-कॉर्ड से सुसज्जित हैं।",
    medical: "🚑 **तत्काल चिकित्सा सहायता:** प्राथमिक चिकित्सा केंद्र स्तर 1, कॉनकोर्स ज़ोन सी पर स्थित है। हर मुख्य निकास पर चिकित्सा दल तैनात हैं। यदि आप अपनी सीट पर हैं, तो शांत रहें और आपातकालीन एसओएस बटन पर क्लिक करें।",
    lost: "🎒 **खोया और पाया केंद्र:** कृपया गेट 1 के पास केंद्रीय सहायता डेस्क पर खोई हुई वस्तुओं की रिपोर्ट करें। जमा की गई वस्तुओं का रीयल-टाइम रिकॉर्ड रखा जाता है।",
    food: "🍔 **खाद्य और पेय स्टॉल:** मुख्य फूड कोर्ट स्तर 2, ज़ोन बी पर है। इसमें अंतर्राष्ट्रीय व्यंजन और गतिशील प्रतीक्षा समय काउंटर शामिल हैं। मोबाइल से ऑर्डर कर लेन 3 पर सीधे प्राप्त कर सकते हैं।",
    security: "🛡️ **सुरक्षा सहायता:** नियॉन पीले रंग की जैकेट पहने फीफा सुरक्षा अधिकारी हर 15 मीटर पर तैनात हैं। सुरक्षा मुख्यालय कॉनकोर्स ज़ोन ए के भीतर स्थित है।",
    timing: "⏱️ **मैच का समय:** मैच शुरू होने का समय स्थानीय समयानुसार 18:00 बजे था। वर्तमान खेल का समय दूसरा हाफ (64') है। स्टेडियम के प्रवेश द्वार मैच के 1 घंटे बाद तक खुले रहेंगे।",
    ticket: "🎟️ **टिकट सहायता डेस्क:** डिजिटल टिकट संबंधी पूछताछ गेट 2 के पास टिकट समाधान केबिन में की जा सकती है। कृपया स्कैनर पर अपने फोन की ब्राइटनेस अधिकतम रखें।",
    default: "🤖 **एआई इंटेलिजेंस:** मैं सहायता के लिए तैयार हूँ! आप गेट, सीट, भोजन, आपातकाल, सुलभ मार्ग या मैच के विवरण के बारे में पूछ सकते हैं। टाइप करें: 'गेट 5' या 'शौचालय कहाँ है?'"
  },
  es: {
    gate5: "🏟️ **Guía de Puerta 5:** Ubicada en el sector noreste del Estadio Lusail. Acceso directo a los Bloques B y C. El tiempo de espera es de 2 minutos (flujo rápido). Se recomienda ingresar por la Estación de Tranvía Norte.",
    seat: "🛋️ **Navegación de Asientos:** El estadio está dividido en 4 bloques de colores: Verde (Bloque A), Azul (Bloque B), Naranja (Bloque C) y Amarillo (Bloque D). Busque el código alfanumérico en su entrada (ej., A-14-102) y siga las luces LED verdes en los pasillos.",
    parking: "🚗 **Logística de Estacionamiento:** El lote A (VIP) está al 98% de su capacidad. Diríjase al estacionamiento B (Público General) que cuenta con 420 espacios disponibles. Cargadores eléctricos en la Fila 4.",
    washroom: "🚻 **Baños Cercanos:** Los sanitarios se encuentran detrás del Bloque B de asientos, junto al puesto de comida 12. Equipados con botones de alarma de emergencia para personas con discapacidad.",
    medical: "🚑 **Soporte Médico Inmediato:** La estación de Primeros Auxilios está en el Nivel 1, Consecución Zona C. Los médicos están apostados en cada salida principal. Si está en su asiento, presione el botón de SOS.",
    lost: "🎒 **Oficina de Objetos Perdidos:** Reporte artículos extraviados en la Mesa de Ayuda Central cerca de la Puerta 1. Todos los artículos se registran digitalmente al instante.",
    food: "🍔 **Área de Comidas:** El patio gastronómico principal está en el Nivel 2, Zona B. Ofrece opciones internacionales y vegetarianas. Puede ordenar por su teléfono y retirar en el carril 3.",
    security: "🛡️ **Asistencia de Seguridad:** Los guardias de seguridad de la FIFA con chalecos amarillos están ubicados cada 15 metros. El cuartel de seguridad está en la Zona A.",
    timing: "⏱️ **Horario del Partido:** El inicio fue a las 18:00 hora local. El tiempo de juego actual es en el 2º tiempo (64'). Las puertas permanecerán abiertas hasta una hora después del partido.",
    ticket: "🎟️ **Mesa de Entradas:** Consultas sobre entradas móviles en las cabinas de resolución cerca de la Puerta 2. Configure el brillo de su pantalla al máximo para escanear.",
    default: "🤖 **Inteligencia IA:** ¡Estoy listo! Puede preguntar sobre puertas, asientos, comida, emergencias, accesibilidad o partidos. Intente escribir: '¿Dónde está el Bloque B?' o 'Lote de Estacionamiento'."
  }
};

// Interactive Stadium Navigation Data
const stadiumZonesData = {
  en: {
    "zone-gate-1": { title: "Gate 1 (South Entrance)", status: "🟢 Optimal Flow", wait: "1 min wait", occupancy: "15%", details: "Primary transit point linking the southern metro rail terminal to Seating Block A. High accessibility features installed." },
    "zone-gate-3": { title: "Gate 3 (East Entrance)", status: "🔴 High Density", wait: "15 min wait", occupancy: "92%", details: "Heavy foot traffic detected due to high shuttle arrivals. Re-route alert: attendees advised to use Gate 5." },
    "zone-gate-5": { title: "Gate 5 (North-East Gate)", status: "🟢 Rapid Entry", wait: "2 min wait", occupancy: "24%", details: "Extremely clear. Perfect transit route for visitors arriving from North Parking Lot B." },
    "zone-block-a": { title: "Seating Block A (Green Zone)", status: "🟡 Moderate", wait: "No queues at aisles", occupancy: "72%", details: "Located directly adjacent to the main VIP tribune. Excellent view of the pitch. Quick access to medical room 1." },
    "zone-block-b": { title: "Seating Block B (Blue Zone)", status: "🟢 Optimal", wait: "No queues at aisles", occupancy: "60%", details: "East stands. High family-friendly environment. Fully equipped with multi-sensory pods for sensory needs." },
    "zone-block-c": { title: "Seating Block C (Orange Zone)", status: "🔴 Busy", wait: "Aisle queuing expected", occupancy: "88%", details: "North-West fan zone. Highly energetic atmosphere. Heavy congestion at local corridors during game stops." },
    "zone-food-court": { title: "Level 2 Food Concourse", status: "🟡 8 Min Queue", wait: "8 min average", occupancy: "75%", details: "Offers local and continental menus. Digital payment mandatory. Mobile pre-ordering active at lanes 2-4." },
    "zone-parking-a": { title: "Parking Lot A (West)", status: "🔴 98% Full", wait: "Aisle gridlock", occupancy: "98%", details: "Mainly VIP and reserved press parking. EV charging fully occupied. Please bypass to Lot B." },
    "zone-medical": { title: "Concourse Medical Clinic 1", status: "🟢 Fully Staffed", wait: "Immediate Attention", occupancy: "10%", details: "Equipped for critical care and cardiac support. 2 ambulances stationed outside. Direct emergency hotlines active." },
    "zone-washrooms": { title: "Main Concourse Sanitary Hub B", status: "🟢 Clear", wait: "No queue", occupancy: "30%", details: "Includes 8 clean restrooms, 4 family units, and 2 fully accessible ADA-compliant washrooms." }
  },
  hi: {
    "zone-gate-1": { title: "गेट 1 (दक्षिणी प्रवेश द्वार)", status: "🟢 इष्टतम प्रवाह", wait: "1 मिनट प्रतीक्षा", occupancy: "15%", details: "दक्षिणी मेट्रो रेल टर्मिनल को ब्लॉक ए से जोड़ने वाला मुख्य बिंदु। पूर्ण सुलभता विशेषताएं स्थापित हैं।" },
    "zone-gate-3": { title: "गेट 3 (पूर्वी प्रवेश द्वार)", status: "🔴 उच्च भीड़", wait: "15 मिनट प्रतीक्षा", occupancy: "92%", details: "शटल बस आगमन के कारण भारी भीड़। सलाह: प्रवेश के लिए गेट 5 का उपयोग करें।" },
    "zone-gate-5": { title: "गेट 5 (उत्तर-पूर्वी गेट)", status: "🟢 तेजी से प्रवेश", wait: "2 मिनट प्रतीक्षा", occupancy: "24%", details: "अत्यधिक खाली मार्ग। पार्किंग स्थल बी से आने वाले दर्शकों के लिए आदर्श मार्ग।" },
    "zone-block-a": { title: "सीट ब्लॉक ए (ग्रीन जोन)", status: "🟡 मध्यम", wait: "कोई कतार नहीं", occupancy: "72%", details: "मुख्य वीआईपी ट्रिब्यून के ठीक बगल में स्थित है। मैदान का उत्कृष्ट दृश्य। चिकित्सा कक्ष 1 तक त्वरित पहुँच।" },
    "zone-block-b": { title: "सीट ब्लॉक बी (ब्लू ज़ोन)", status: "🟢 इष्टतम", wait: "कोई कतार नहीं", occupancy: "60%", details: "पूर्वी दर्शक दीर्घा। पारिवारिक वातावरण। सुलभ संवेदी सहायता इकाइयों से सुसज्जित।" },
    "zone-block-c": { title: "सीट ब्लॉक सी (ऑरेंज जोन)", status: "🔴 व्यस्त", wait: "अपेक्षाकृत व्यस्त गलियारा", occupancy: "88%", details: "उत्तर-पश्चिमी प्रशंसक क्षेत्र। ऊर्जावान माहौल। खेल विराम के दौरान भारी भीड़ संभव है।" },
    "zone-food-court": { title: "स्तर 2 फूड कॉनकोर्स", status: "🟡 8 मिनट प्रतीक्षा", wait: "8 मिनट औसत", occupancy: "75%", details: "स्थानीय और अंतर्राष्ट्रीय व्यंजनों की उपलब्धता। डिजिटल भुगतान अनिवार्य। मोबाइल प्री-ऑर्डर सेवा सक्रिय।" },
    "zone-parking-a": { title: "पार्किंग स्थल ए (पश्चिम)", status: "🔴 98% पूर्ण", wait: "जाम की स्थिति", occupancy: "98%", details: "मुख्य रूप से वीआईपी और मीडिया पार्किंग क्षेत्र। ईवी चार्जिंग पूर्णतः व्यस्त। पार्किंग स्थल बी का उपयोग करें।" },
    "zone-medical": { title: "कॉनकोर्स मेडिकल क्लिनिक 1", status: "🟢 पूर्ण स्टाफ उपलब्ध", wait: "तुरंत ध्यान", occupancy: "10%", details: "गंभीर आपातकालीन चिकित्सा के लिए पूर्णतः सुसज्जित। बाहर 2 एम्बुलेंस तैयार हैं।" },
    "zone-washrooms": { title: "मुख्य कॉनकोर्स स्वच्छता केंद्र बी", status: "🟢 खाली", wait: "कोई कतार नहीं", occupancy: "30%", details: "8 साफ शौचालय, 4 पारिवारिक इकाइयां और 2 व्हीलचेयर सुलभ शौचालय शामिल हैं।" }
  },
  es: {
    "zone-gate-1": { title: "Puerta 1 (Acceso Sur)", status: "🟢 Flujo Óptimo", wait: "1 min espera", occupancy: "15%", details: "Punto de tránsito principal que une el metro sur con el Bloque A. Rampas de acceso disponibles." },
    "zone-gate-3": { title: "Puerta 3 (Acceso Este)", status: "🔴 Alta Densidad", wait: "15 min espera", occupancy: "92%", details: "Congestión peatonal por llegada masiva de transportes. Alerta de desvío: use la Puerta 5." },
    "zone-gate-5": { title: "Puerta 5 (Acceso Noreste)", status: "🟢 Entrada Rápida", wait: "2 min espera", occupancy: "24%", details: "Extremadamente fluido. Ruta ideal para visitantes que llegan desde el Estacionamiento Norte Lote B." },
    "zone-block-a": { title: "Bloque de Asiento A (Zona Verde)", status: "🟡 Moderado", wait: "Sin colas en pasillos", occupancy: "72%", details: "Situado al lado de la tribuna VIP principal. Excelente vista panorámica. Acceso rápido a sala médica." },
    "zone-block-b": { title: "Bloque de Asiento B (Zona Azul)", status: "🟢 Óptimo", wait: "Sin colas en pasillos", occupancy: "60%", details: "Tribunas del este. Ambiente familiar. Equipado con cabinas sensoriales de asistencia." },
    "zone-block-c": { title: "Bloque de Asiento C (Zona Naranja)", status: "🔴 Concurrido", wait: "Colas previstas", occupancy: "88%", details: "Zona de hinchas del noroeste. Ambiente muy enérgico. Congestión fuerte en pasillos durante el entretiempo." },
    "zone-food-court": { title: "Patio de Comidas Nivel 2", status: "🟡 8 Min de Cola", wait: "8 min promedio", occupancy: "75%", details: "Menús locales e internacionales. Pago digital obligatorio. Pedidos anticipados habilitados en carriles 2-4." },
    "zone-parking-a": { title: "Estacionamiento A (Oeste)", status: "🔴 98% Lleno", wait: "Lento movimiento", occupancy: "98%", details: "Reservado para VIP y prensa. Estaciones de carga eléctrica completas. Diríjase al Lote B." },
    "zone-medical": { title: "Clínica Médica Consecución 1", status: "🟢 Personal Completo", wait: "Atención Inmediata", occupancy: "10%", details: "Equipada para cuidados críticos. 2 ambulancias apostadas afuera. Botón de SOS directamente enlazado." },
    "zone-washrooms": { title: "Hub Sanitario Consecución B", status: "🟢 Libre", wait: "Sin colas", occupancy: "30%", details: "8 sanitarios limpios, 4 familiares y 2 sanitarios adaptados para sillas de ruedas." }
  }
};

// State Variables
let currentLanguage = 'en';
let accessibilityLargeText = false;
let accessibilityWheelchair = false;
let accessibilityElevators = false;
let accessibilityWashrooms = false;
let isAudioReading = false;
let matchMinute = 64;
let alarmActive = false;
let audioCtx = null;
let alarmInterval = null;

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
  // Check if speech synthesis is supported
  const synthSupported = 'speechSynthesis' in window;
  console.log("Speech synthesis support: ", synthSupported);

  // Initialize Elements & Event Listeners
  initLanguageSwitcher();
  initChatbot();
  initInteractiveStadiumMap();
  initHeatmapFilter();
  initLiveMatchTicker();
  initEmergencyForm();
  initAccessibilitySwitches();
  initAudioGuide();
  
  // Set Initial Language content
  setLanguage(currentLanguage);

  // Trigger default simulation loops
  startSimulationLoops();
  
  // Render lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// Setup Language Switcher
function initLanguageSwitcher() {
  const btnEn = document.getElementById("lang-en");
  const btnHi = document.getElementById("lang-hi");
  const btnEs = document.getElementById("lang-es");

  const selectLang = (lang) => {
    currentLanguage = lang;
    document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.remove("border-neon-blue", "text-neon-blue", "bg-cyan-950/40"));
    
    if (lang === 'en') btnEn.classList.add("border-neon-blue", "text-neon-blue", "bg-cyan-950/40");
    if (lang === 'hi') btnHi.classList.add("border-neon-blue", "text-neon-blue", "bg-cyan-950/40");
    if (lang === 'es') btnEs.classList.add("border-neon-blue", "text-neon-blue", "bg-cyan-950/40");

    setLanguage(lang);
  };

  if (btnEn) btnEn.addEventListener("click", () => selectLang('en'));
  if (btnHi) btnHi.addEventListener("click", () => selectLang('hi'));
  if (btnEs) btnEs.addEventListener("click", () => selectLang('es'));
}

// Update all translation tags on screen
function setLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Add fade animation out
  const fadeElements = document.querySelectorAll(".lang-fade");
  fadeElements.forEach(el => el.classList.add("lang-fade-out"));

  setTimeout(() => {
    // Translate data attributes [data-translate]
    document.querySelectorAll("[data-translate]").forEach(el => {
      const key = el.getAttribute("data-translate");
      if (t[key]) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = t[key];
        } else {
          el.innerHTML = t[key];
        }
      }
    });

    // Translate quick queries in chatbot
    document.querySelectorAll("[data-chat-query]").forEach(el => {
      const queryKey = el.getAttribute("data-chat-query");
      if (t["q_" + queryKey]) {
        el.innerText = t["q_" + queryKey];
      }
    });

    // Re-highlight active stadium zone translation if selected
    const activeZone = document.querySelector(".stadium-area.active");
    if (activeZone) {
      updateZoneDetailsCard(activeZone.id);
    }

    // Refresh lucide icons inside translated nodes
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Add fade animation back in
    fadeElements.forEach(el => el.classList.remove("lang-fade-out"));
  }, 200);
}

// Chatbot Logic
function initChatbot() {
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  // Handle Send Button/Submit
  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = chatInput.value.trim();
      if (!message) return;

      appendChatMessage("user", message);
      chatInput.value = "";
      
      triggerBotResponse(message);
    });
  }

  // Handle Quick Actions
  document.querySelectorAll("[data-chat-query]").forEach(chip => {
    chip.addEventListener("click", () => {
      const queryKey = chip.getAttribute("data-chat-query");
      const queryText = translations[currentLanguage]["q_" + queryKey];
      
      appendChatMessage("user", queryText);
      triggerBotResponseByQueryKey(queryKey);
    });
  });

  // Append initial welcome message
  setTimeout(() => {
    if (chatMessages && chatMessages.children.length === 0) {
      appendChatMessage("bot", translations[currentLanguage].chat_welcome);
    }
  }, 400);
}

function appendChatMessage(sender, text) {
  const chatMessages = document.getElementById("chat-messages");
  if (!chatMessages) return;

  const msgDiv = document.createElement("div");
  msgDiv.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-3 items-end gap-2 transition-all duration-300`;

  const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Use simple marked or replace markdown syntax for standard rich text display
  const formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');

  if (sender === 'user') {
    msgDiv.innerHTML = `
      <div class="max-w-[80%] bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl rounded-br-none px-4 py-2.5 text-sm shadow-md">
        <p>${formattedText}</p>
        <span class="block text-[10px] text-cyan-100 text-right mt-1 font-mono">${timeString}</span>
      </div>
    `;
  } else {
    msgDiv.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-lg">
        <span class="text-xs font-bold text-neon-blue font-display">AI</span>
      </div>
      <div class="max-w-[80%] bg-slate-900/90 border border-slate-800 text-slate-100 rounded-2xl rounded-bl-none px-4 py-2.5 text-sm shadow-md">
        <p>${formattedText}</p>
        <span class="block text-[10px] text-slate-500 text-left mt-1 font-mono">${timeString}</span>
      </div>
    `;
  }

  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Typing Indicator visual effect
function showTypingIndicator() {
  const chatMessages = document.getElementById("chat-messages");
  if (!chatMessages) return null;

  const indicatorDiv = document.createElement("div");
  indicatorDiv.id = "chat-typing-indicator";
  indicatorDiv.className = "flex justify-start mb-3 items-end gap-2";
  indicatorDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-500/30 flex items-center justify-center shrink-0">
      <span class="text-xs font-bold text-neon-blue font-display">AI</span>
    </div>
    <div class="bg-slate-900/90 border border-slate-800 rounded-2xl rounded-bl-none px-4 py-3.5 shadow-md flex items-center gap-1.5">
      <div class="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style="animation-delay: 0ms"></div>
      <div class="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style="animation-delay: 150ms"></div>
      <div class="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style="animation-delay: 300ms"></div>
    </div>
  `;
  chatMessages.appendChild(indicatorDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return indicatorDiv;
}

function removeTypingIndicator() {
  const indicator = document.getElementById("chat-typing-indicator");
  if (indicator) indicator.remove();
}

// Match user input words against defined categories
function triggerBotResponse(text) {
  const cleanText = text.toLowerCase();
  let queryKey = 'default';

  if (cleanText.includes("gate 5") || cleanText.includes("gate5") || cleanText.includes("द्वार 5")) {
    queryKey = 'gate5';
  } else if (cleanText.includes("seat") || cleanText.includes("reach") || cleanText.includes("block") || cleanText.includes("सीट") || cleanText.includes("दीर्घा")) {
    queryKey = 'seat';
  } else if (cleanText.includes("park") || cleanText.includes("car") || cleanText.includes("vehicle") || cleanText.includes("पार्किंग")) {
    queryKey = 'parking';
  } else if (cleanText.includes("washroom") || cleanText.includes("toilet") || cleanText.includes("restroom") || cleanText.includes("शौचालय")) {
    queryKey = 'washroom';
  } else if (cleanText.includes("medical") || cleanText.includes("doctor") || cleanText.includes("ambulance") || cleanText.includes("हॉस्पिटल") || cleanText.includes("चिकित्सा")) {
    queryKey = 'medical';
  } else if (cleanText.includes("lost") || cleanText.includes("found") || cleanText.includes("bag") || cleanText.includes("खोया")) {
    queryKey = 'lost';
  } else if (cleanText.includes("food") || cleanText.includes("eat") || cleanText.includes("water") || cleanText.includes("restaurant") || cleanText.includes("फूड") || cleanText.includes("भूख")) {
    queryKey = 'food';
  } else if (cleanText.includes("security") || cleanText.includes("police") || cleanText.includes("help") || cleanText.includes("सुरक्षा")) {
    queryKey = 'security';
  } else if (cleanText.includes("time") || cleanText.includes("schedule") || cleanText.includes("match") || cleanText.includes("समय")) {
    queryKey = 'timing';
  } else if (cleanText.includes("ticket") || cleanText.includes("scan") || cleanText.includes("booking") || cleanText.includes("टिकट")) {
    queryKey = 'ticket';
  }

  triggerBotResponseByQueryKey(queryKey);
}

function triggerBotResponseByQueryKey(key) {
  showTypingIndicator();

  // Answer with simulated stadium latency
  setTimeout(() => {
    removeTypingIndicator();
    const answer = chatAnswers[currentLanguage][key] || chatAnswers[currentLanguage]['default'];
    appendChatMessage("bot", answer);
  }, 750);
}

// Interactive SVG Blueprint Navigation
function initInteractiveStadiumMap() {
  const svgAreas = document.querySelectorAll(".stadium-area");
  
  svgAreas.forEach(area => {
    area.addEventListener("click", () => {
      // Toggle active states
      svgAreas.forEach(a => a.classList.remove("active", "stroke-[3px]", "scale-[1.01]"));
      area.classList.add("active");
      
      // Update data details panel
      updateZoneDetailsCard(area.id);
    });
  });
}

function updateZoneDetailsCard(zoneId) {
  const container = document.getElementById("nav-zone-details");
  const data = stadiumZonesData[currentLanguage][zoneId];
  
  if (!container || !data) return;

  // Render detailed zone card with custom visual indicators
  let statusColorClass = "text-emerald-400 border-emerald-500/20 bg-emerald-950/20";
  if (data.status.includes("High") || data.status.includes("Busy") || data.status.includes("98%")) {
    statusColorClass = "text-rose-400 border-rose-500/20 bg-rose-950/20";
  } else if (data.status.includes("Moderate") || data.status.includes("8 Min") || data.status.includes("🟡")) {
    statusColorClass = "text-amber-400 border-amber-500/20 bg-amber-950/20";
  }

  container.innerHTML = `
    <div class="flex flex-col gap-4 animate-fadeIn">
      <div class="flex items-center justify-between">
        <h4 class="text-xl font-bold font-display text-white">${data.title}</h4>
        <span class="px-3 py-1 rounded-full text-xs font-mono border ${statusColorClass}">
          ${data.status}
        </span>
      </div>
      
      <div class="grid grid-cols-2 gap-3">
        <div class="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
          <span class="text-[10px] text-slate-500 font-mono block uppercase tracking-wider" data-translate="heatmap_medium">Average Wait</span>
          <span class="text-lg font-bold font-display text-neon-blue">${data.wait}</span>
        </div>
        <div class="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
          <span class="text-[10px] text-slate-500 font-mono block uppercase tracking-wider">Density Metric</span>
          <span class="text-lg font-bold font-display text-neon-green">${data.occupancy}</span>
        </div>
      </div>

      <div class="text-slate-300 text-sm leading-relaxed">
        <p>${data.details}</p>
      </div>

      <div class="pt-2 border-t border-slate-800/60 flex items-center gap-3">
        <button onclick="readAloudText('${data.title}. ${data.status}. ${data.details}')" class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-xs text-neon-blue hover:bg-cyan-900/60 transition-all">
          <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
          <span data-translate="access_audio">Audio Guide</span>
        </button>
        <button onclick="triggerDirectionsSim('${data.title}')" class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-xs text-neon-green hover:bg-emerald-900/60 transition-all ml-auto">
          <i data-lucide="navigation" class="w-3.5 h-3.5"></i>
          <span>Directions</span>
        </button>
      </div>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function triggerDirectionsSim(zoneName) {
  appendChatMessage("bot", `🗺️ **Live HUD Navigation Route:** Initializing precise path-finding to **${zoneName}** from Gate 1. Follow the purple neon glowing indicators on your stadium floor display. Elevator availability: Normal.`);
  
  // Flash accessibility wheelchair routing if active
  if (accessibilityWheelchair) {
    const route = document.getElementById("svg-wheelchair-path");
    if (route) {
      route.classList.add("animate-pulse-slow", "stroke-purple-400");
    }
  }

  // Scroll to chatbot so user sees the route guide instantly
  document.getElementById("chatbot-section").scrollIntoView({ behavior: 'smooth' });
}

// Crowd Heatmap Category Filter Logic
function initHeatmapFilter() {
  const filterBtns = document.querySelectorAll(".heatmap-filter-btn");
  
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("bg-cyan-950/60", "text-neon-blue", "border-cyan-500/30"));
      btn.classList.add("bg-cyan-950/60", "text-neon-blue", "border-cyan-500/30");
      
      const category = btn.getAttribute("data-heatmap-category");
      const heatmapCards = document.querySelectorAll("[data-zone-category]");
      
      heatmapCards.forEach(card => {
        if (category === "all" || card.getAttribute("data-zone-category") === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// Live Match Timeline & Countdown Ticker
function initLiveMatchTicker() {
  const minuteEl = document.getElementById("match-live-minute");
  const clockEl = document.getElementById("live-system-clock");

  // Local Time updater
  setInterval(() => {
    if (clockEl) {
      const now = new Date();
      clockEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    }
  }, 1000);

  // Match Minute simulated ticker
  setInterval(() => {
    if (minuteEl && matchMinute < 90) {
      matchMinute += 1;
      minuteEl.innerText = matchMinute + "'";
      
      // Update countdown widget too
      const countdownSecs = document.getElementById("match-countdown-sec");
      if (countdownSecs) {
        let currentSecs = parseInt(countdownSecs.innerText);
        if (currentSecs > 0) {
          countdownSecs.innerText = (currentSecs - 1).toString().padStart(2, '0');
        } else {
          countdownSecs.innerText = "59";
          const countdownMins = document.getElementById("match-countdown-min");
          if (countdownMins) {
            let currentMins = parseInt(countdownMins.innerText);
            if (currentMins > 0) {
              countdownMins.innerText = (currentMins - 1).toString().padStart(2, '0');
            }
          }
        }
      }
    }
  }, 15000); // Ticks match minutes slightly faster for demonstration
}

// Emergency SOS Center with Web Audio Synthesis Alarm
function initEmergencyForm() {
  const sosBtn = document.getElementById("initiate-sos-btn");
  const modal = document.getElementById("emergency-modal");
  const form = document.getElementById("emergency-form");
  const closeModal = document.getElementById("close-emergency-modal");

  if (sosBtn && modal) {
    sosBtn.addEventListener("click", () => {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
      modal.classList.remove("flex");
      modal.classList.add("hidden");
      stopSOSAlarm();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Activate SOS Siren visual indicator
      alarmActive = true;
      document.getElementById("sos-alert-beacon").classList.remove("hidden");
      startSOSAlarm();

      // Show alert on screen
      alert("🚨 FIFA Command center received your coordinates. Team is deployed.");
      modal.classList.add("hidden");
    });
  }
}

// Web Audio API SOS Siren sound synthesis loop
function startSOSAlarm() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (alarmInterval) clearInterval(alarmInterval);

  alarmInterval = setInterval(() => {
    if (!alarmActive) return;
    
    // Play dual futuristic siren frequencies
    playTone(750, 0.2);
    setTimeout(() => {
      if (alarmActive) playTone(950, 0.2);
    }, 250);
  }, 600);
}

function playTone(freq, duration) {
  try {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    // Add lowpass filter to make it sound cleaner
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2000, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (error) {
    console.warn("Failed sound: ", error);
  }
}

function stopSOSAlarm() {
  alarmActive = false;
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
  const beacon = document.getElementById("sos-alert-beacon");
  if (beacon) beacon.classList.add("hidden");
}

window.deactivateSOSAlarm = function() {
  stopSOSAlarm();
};

// Accessibility Features Integration
function initAccessibilitySwitches() {
  const switchWheelchair = document.getElementById("switch-wheelchair");
  const switchElevators = document.getElementById("switch-elevators");
  const switchWashrooms = document.getElementById("switch-washrooms");
  const switchLargeText = document.getElementById("switch-large-text");

  if (switchLargeText) {
    switchLargeText.addEventListener("change", (e) => {
      accessibilityLargeText = e.target.checked;
      if (accessibilityLargeText) {
        document.body.classList.add("accessibility-large-text");
      } else {
        document.body.classList.remove("accessibility-large-text");
      }
    });
  }

  // Wheelchair accessible paths on map SVG
  if (switchWheelchair) {
    switchWheelchair.addEventListener("change", (e) => {
      accessibilityWheelchair = e.target.checked;
      const pathEl = document.getElementById("svg-wheelchair-path");
      if (pathEl) {
        if (accessibilityWheelchair) {
          pathEl.classList.remove("hidden");
          pathEl.classList.add("animate-pulse-slow");
        } else {
          pathEl.classList.add("hidden");
          pathEl.classList.remove("animate-pulse-slow");
        }
      }
    });
  }

  // Elevators accessibility indicators
  if (switchElevators) {
    switchElevators.addEventListener("change", (e) => {
      accessibilityElevators = e.target.checked;
      const elevatorIcons = document.querySelectorAll(".svg-elevator-icon");
      elevatorIcons.forEach(icon => {
        if (accessibilityElevators) {
          icon.classList.remove("hidden");
          icon.classList.add("animate-bounce");
        } else {
          icon.classList.add("hidden");
          icon.classList.remove("animate-bounce");
        }
      });
    });
  }

  // Accessible washroom highlighting
  if (switchWashrooms) {
    switchWashrooms.addEventListener("change", (e) => {
      accessibilityWashrooms = e.target.checked;
      const washroomObj = document.getElementById("zone-washrooms");
      if (washroomObj) {
        if (accessibilityWashrooms) {
          washroomObj.classList.add("fill-purple-500/40", "stroke-purple-400", "stroke-[3px]");
        } else {
          washroomObj.classList.remove("fill-purple-500/40", "stroke-purple-400", "stroke-[3px]");
        }
      }
    });
  }
}

// Audio Guide Announcement Aloud Reader
function initAudioGuide() {
  const announceBtn = document.getElementById("btn-audio-guide");
  if (announceBtn) {
    announceBtn.addEventListener("click", () => {
      const matchStatusText = translations[currentLanguage].match_title + ", " + translations[currentLanguage].match_status + ". Attention fans, Gate 3 is currently busy. Please redirect to Gate 5 for optimal entry speed.";
      readAloudText(matchStatusText);
    });
  }
}

// Text to Speech Synthesizer Function
window.readAloudText = function(text) {
  if (!('speechSynthesis' in window)) {
    alert("Voice synthesis is not supported on this platform browser.");
    return;
  }

  if (isAudioReading) {
    window.speechSynthesis.cancel();
    isAudioReading = false;
    document.querySelectorAll(".audio-btn-indicator").forEach(el => el.innerText = translations[currentLanguage].access_audio_play);
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set voice language matching app selection
  if (currentLanguage === 'hi') utterance.lang = 'hi-IN';
  else if (currentLanguage === 'es') utterance.lang = 'es-ES';
  else utterance.lang = 'en-US';

  utterance.onend = () => {
    isAudioReading = false;
    document.querySelectorAll(".audio-btn-indicator").forEach(el => el.innerText = translations[currentLanguage].access_audio_play);
  };

  utterance.onerror = () => {
    isAudioReading = false;
    document.querySelectorAll(".audio-btn-indicator").forEach(el => el.innerText = translations[currentLanguage].access_audio_play);
  };

  isAudioReading = true;
  document.querySelectorAll(".audio-btn-indicator").forEach(el => el.innerText = translations[currentLanguage].access_audio_stop);
  window.speechSynthesis.speak(utterance);
};

// Simulation Loops to keep the application data fluctuating
function startSimulationLoops() {
  // Random crowd percentage changes
  setInterval(() => {
    const crowdCounts = document.querySelectorAll(".crowd-density-percent");
    crowdCounts.forEach(el => {
      let currentVal = parseInt(el.innerText);
      let diff = Math.floor(Math.random() * 7) - 3; // -3 to +3
      let newVal = Math.max(10, Math.min(99, currentVal + diff));
      el.innerText = newVal + "%";

      // Also adjust colored badge class based on percentage
      const badge = el.parentElement.querySelector(".crowd-density-badge");
      if (badge) {
        if (newVal < 40) {
          badge.innerText = translations[currentLanguage].heatmap_low;
          badge.className = "crowd-density-badge px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/40 text-emerald-400 border border-emerald-500/30";
        } else if (newVal < 80) {
          badge.innerText = translations[currentLanguage].heatmap_medium;
          badge.className = "crowd-density-badge px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/40 text-amber-400 border border-amber-500/30";
        } else {
          badge.innerText = translations[currentLanguage].heatmap_high;
          badge.className = "crowd-density-badge px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/40 text-rose-400 border border-rose-500/30";
        }
      }
    });
  }, 8000);
}
