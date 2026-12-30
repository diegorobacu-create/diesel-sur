# Diesel Sur

Sitio estático institucional en español, sin dependencias de construcción. Se publica desde la raíz de main en GitHub Pages.

## Contenido confirmado

Fuentes: tarjetas comerciales proporcionadas por el responsable del proyecto; ficha de atención de Diesel Sur en Nexo para ubicación y enlace directo a Maps; horario confirmado por el responsable.

- Servicio integral diésel.
- Reparación de bombas inyectoras e inyectores.
- Sistema common rail.
- Diagnóstico por escáner.
- WhatsApp: 351 803 6358.
- Dirección: Av. Armada Argentina 1713, Córdoba Capital.
- Maps: https://maps.app.goo.gl/M78CHre8Fu8QemkX9
- Horarios: lunes a viernes de 9 a 13 y de 15 a 17:30.
- Instagram: https://www.instagram.com/dieselsur_/
- Marcas mencionadas en la tarjeta: Bosch, Delphi, Denso y Siemens. No se afirma representación ni certificación oficial.

No se publican tarifas, antigüedad, garantías ni políticas comerciales sin confirmar. La mención visible de Facebook en la tarjeta no prueba un enlace de perfil; por ello no se enlaza un usuario supuesto.

## Imágenes y marca

El logo se reconstruyó en curvas vectoriales a partir de la tarjeta proporcionada por el usuario. assets/diesel-sur-logo.svg contiene 14 trazados editables, sin fuentes ni imágenes incrustadas. assets/diesel-sur-logo.png es su exportación transparente de 3960 × 540 px. La web usa SVG con PNG de respaldo. Las fotografías de componentes y diagnóstico son imágenes ilustrativas creadas para este sitio mediante la herramienta integrada de generación de imágenes; no representan las instalaciones ni el personal de Diesel Sur. No se utilizaron imágenes del sitio de referencia.

## Funcionamiento

Navegación con anclas y menú móvil. Las preguntas frecuentes se responden en el asistente guiado. El formulario del asistente prepara un mensaje en WhatsApp; el visitante lo revisa y envía desde WhatsApp. El sitio no almacena las consultas ni simula envío a un servidor.

El botón «¿Te ayudamos?» abre un asistente guiado sin IA. Sus respuestas locales cubren servicios, ubicación con enlace directo a Maps, horarios y cómo consultar precios y turnos con el taller. Permite elegir un servicio, completar vehículo y consulta, revisar el mensaje y abrir WhatsApp para enviarlo. No reserva turnos ni envía mensajes automáticamente. Los datos quedan solo en memoria mientras la página está abierta; no utiliza cookies, almacenamiento local ni servicios de chat externos. El enlace flotante a WhatsApp permanece visible también cuando el asistente está disponible.

Para revisar localmente, servir esta carpeta con cualquier servidor estático. index.html, styles.css, app.js, assistant.css, assistant.js y assets/ deben conservar su estructura relativa. No hace falta instalar paquetes para publicar.

## Verificación

Revisión visual de escritorio y móvil, imágenes cargadas, navegación, formulario con acentos y caracteres especiales, validación de mensaje vacío y ausencia de desbordes a 320, 390, 768, 1024 y 1440 px. Esta revisión no constituye una auditoría completa WCAG.

El asistente se verificó a 320, 360, 390, 768 y 1440 px, en pantallas de poca altura y en horizontal. Se revisaron apertura/cierre y foco del diálogo, navegación móvil, conservación del borrador, validación, texto literal seguro, codificación de WhatsApp y alternativas sin JavaScript o sin diálogo nativo. No requiere instalar paquetes ni configurar cuentas o claves.

La atención guiada aprovecha las pautas de Nexo para pedir vehículo/modelo, año, motor si se conoce, síntoma y desde cuándo ocurre. Los presupuestos dependen del trabajo y la evaluación del caso; los turnos quedan sujetos a confirmación del taller. No se trasladaron cuentas o datos demostrativos de Nexo.

## Revisión 2026-12-30

Se reforzó la ubicación y especialidad, el contacto directo junto al asistente, los horarios visibles, el contraste, el bloque de especialidades, los textos de referencia visibles de las imágenes, los metadatos de redes, el favicon, el sitemap y datos estructurados AutoRepair. El sitio no recopila los datos del formulario; se mantiene el flujo voluntario hacia WhatsApp. Falta incorporar fotos auténticas del taller cuando estén disponibles, y completar la verificación visual y de rendimiento en dispositivos reales.

## Simplificación del recorrido

El sitio ahora se organiza en presentación, servicios, cómo consultar y contacto. Se eliminaron la tarjeta institucional repetida, CTA intermedio, barra de contacto repetida y preguntas frecuentes que duplicaban la información. Se mantiene un único formulario guiado en el asistente, accesible desde el botón Preparar mensaje y desde su icono. Los enlaces de servicios siguen prellenando el mensaje específico; el contacto y las imágenes ilustrativas siguen identificados. No se envían mensajes ni se reservan turnos automáticamente.

## Galería de novedades

La sección Novedades incorpora gráficas ilustrativas ya creadas para Diesel Sur. Las imágenes WebP de `assets/novedades/` se publican con su contenido completo y permiten abrir una vista grande. Para actualizar la galería, agregar o sustituir una figura `.news-slide` en index.html con archivo local optimizado y texto alternativo; el control de navegación detecta automáticamente el número de elementos. La reproducción automática se pausa al interactuar, salir de pantalla o activar movimiento reducido. Respeta la navegación y el footer existentes. No hay panel administrativo ni costos de hosting adicionales.

## Desel

El asistente guiado de Diesel Sur se llama Desel. Su mascota 3D original está en `assets/desel-caricatura.webp` (fondo transparente). Conserva el formulario y las respuestas guiadas existentes; no emplea un servicio de IA de pago ni envía mensajes automáticamente.

## Consultas funcionales

Se quitó la guía en tres pasos del cuerpo de la página. El menú Consultas conduce a la tarjeta de consulta guiada de Desel. Los enlaces de WhatsApp directo abren un mensaje editable con modelo, año, motor opcional, síntoma y código de falla opcional; los enlaces de servicio mantienen su contexto. El usuario decide completar y enviar el mensaje desde WhatsApp. El formulario guiado y su vista previa se conservaron.

## Movimiento del carrusel

Cada gráfica permanece 3 segundos quieta y pasa a la siguiente en una transición de 680 ms con aceleración y frenado cúbicos. Las copias de extremos permiten el bucle continuo hacia adelante. El botón de reproducción no se muestra normalmente; se accede por teclado si se necesita pausar permanentemente. Se pausa al interactuar, quedar fuera de pantalla y con movimiento reducido. Las flechas y el desplazamiento táctil se mantienen.
