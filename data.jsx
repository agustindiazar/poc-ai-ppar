// POC PPAR · contenido + iconos (Lucide-style, currentColor)
// Extraído del documento interno "Alineamiento interno — POC AI · Junio 2026".

const ICON_PATHS = {
  'arrow-right':   'M5 12h14 M12 5l7 7-7 7',
  'arrow-left':    'M19 12H5 M12 19l-7-7 7-7',
  'chevron-right': 'm9 18 6-6-6-6',
  'chevron-down':  'm6 9 6 6 6-6',
  'compass':       'm16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z',
  'message':       'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  'users':         'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  'book':          'M12 7v14 M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
  'globe':         'M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  'monitor':       'M8 21h8 M12 17v4',
  'megaphone':     'm3 11 18-5v12L3 14v-3z M11.6 16.8a3 3 0 1 1-5.8-1.6',
  'shield':        'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  'check':         'M20 6 9 17l-5-5',
  'alert':         'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z M12 9v4 M12 17h.01',
  'clock':         'M12 6v6l4 2',
  'plus':          'M5 12h14 M12 5v14',
  'doc':           'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z M14 2v5h5 M16 13H8 M16 17H8 M10 9H8',
  'home':          'M3 10.5 12 3l9 7.5 M5 9.5V21h14V9.5 M9 21v-6h6v6',
  'cpu':           'M9 9h6v6H9z M9 2v2 M15 2v2 M9 20v2 M15 20v2 M20 9h2 M20 14h2 M2 9h2 M2 14h2',
};
// Icons drawn with an extra <rect>/<circle> overlay where the single path is not enough.
const ICON_EXTRAS = {
  'compass':   '<circle cx="12" cy="12" r="10"/>',
  'monitor':   '<rect x="2" y="3" width="20" height="14" rx="2"/>',
  'globe':     '<circle cx="12" cy="12" r="10"/>',
  'cpu':       '<rect x="4" y="4" width="16" height="16" rx="2"/>',
  'clock':     '<circle cx="12" cy="12" r="10"/>',
};

const Icon = ({ name, size = 24, stroke = 2, style }) => {
  const d = ICON_PATHS[name] || '';
  const segs = d.split(' M').map((s, i) => (i === 0 ? s : 'M' + s)).filter(Boolean);
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: (ICON_EXTRAS[name] || '') + segs.map(s => `<path d="${s}"/>`).join('') }}
    />
  );
};

// ---- Grupos ----
const GROUPS = {
  inicio:  { label: 'Punto de partida', tone: 'neutral' },
  interno: { label: 'Internamente',     tone: 'brand' },
  externo: { label: 'Externamente',     tone: 'amber' },
};

// ---- Secciones ----
const SECTIONS = [
  {
    id: 'inicio', group: 'inicio', num: '00', icon: 'compass',
    title: 'De dónde viene esta iniciativa',
    teaser: 'Dónde estamos parados y por qué esta POC importa.',
    lead: [
      'En el último All Hands, Varu, Pato, Facu y Cami trazaron el mapa donde estamos parados. La IA no es una novedad a observar desde afuera: ya está cambiando la forma en que Magoya trabaja, vende y construye valor.',
      'La apuesta de Magoya no es vender IA. Es seguir resolviendo problemas reales de clientes reales — pero ahora con herramientas que permiten hacer más, más rápido y con mayor calidad. Lo que nos diferencia es la parte fancy con data real: cualquiera puede hacer una demo vacía; nosotros la construimos sobre el negocio concreto del cliente.',
    ],
    blocks: [
      { icon: 'clock', title: 'Horas de vuelo', body: 'La única forma de volverse expertos es haciendo. Esta POC sobre PPAR es exactamente eso: construir sobre un caso real, con data real, y documentar los aprendizajes.' },
      { icon: 'book', title: 'Conocimiento compartido', body: 'Lo que aprenden Santi y Martín en esta integración tiene que quedar disponible para todo el equipo. El All Hands fue claro: si la información queda en privados o en drives personales, no le sirve a Magoya. Documentar es parte del entregable.' },
      { icon: 'cpu', title: 'Problem solvers, no recursos por hora', body: 'Ya no alcanza con ejecutar lo que piden. Magoya tiene que llegar con una propuesta que el cliente no imaginaba. Esta POC es ejercitar ese músculo.' },
      { icon: 'globe', title: 'Infraestructura: Google Cloud', body: 'El equipo ya experimentó con Azure (Bayer) y se planea probar AWS en otro proyecto. Esta POC corre sobre Google Cloud, completando las tres plataformas principales con experiencia real.' },
    ],
  },
  {
    id: 'que-hacemos', group: 'interno', num: '01', icon: 'message',
    title: 'Qué vamos a hacer',
    teaser: 'Una capa de IA conversacional sobre el backend real de PPAR.',
    lead: [
      'Una capa de IA conversacional sobre el backend real de Precision Planting Argentina. El dealer puede consultar y operar en lenguaje natural — sin navegar menús, sin exportar Excel.',
      'Foco inicial: módulo de estadísticas. El dealer pregunta «¿cuánto vendí este mes?» y obtiene la respuesta desde los datos reales del sistema. La arquitectura de tools permite sumar un segundo módulo — draft de cotización en lenguaje natural — sin duplicar complejidad técnica.',
    ],
    meta: [
      { k: 'Infraestructura', v: 'Google Cloud' },
      { k: 'Base técnica', v: 'Backend existente PPAR' },
      { k: 'Tipo de proyecto', v: 'POC — velocidad primero' },
    ],
    blocks: [
      { tag: 'Tool 1', title: 'Consulta de estadísticas en lenguaje natural', body: 'El dealer pregunta en lenguaje libre. La IA usa las queries existentes del backend como herramientas, filtra por organización (sin exponer datos de otros dealers) y devuelve datos reales con formato conversacional.' },
      { tag: 'Tool 2', title: 'Draft de cotización desde lenguaje natural', body: 'El dealer describe la necesidad. La IA arma un borrador para revisar — no para enviar directo. La misma arquitectura de Tool 1 soporta Tool 2 sin reescritura mayor.' },
    ],
    note: { tone: 'brand', text: 'Scope técnico detallado a definir con Santi + Martín — semana del 2 de junio.' },
  },
  {
    id: 'equipo', group: 'interno', num: '02', icon: 'users',
    title: 'Con quiénes y en qué tiempos',
    teaser: 'Equipo core reducido, velocidad como criterio de éxito.',
    lead: [
      'El equipo core es reducido e intencionalmente ágil. La velocidad de la POC depende de mantenerlo así.',
    ],
    team: [
      { initials: 'AD', name: 'Agustín Díaz', role: 'Product Manager' },
      { initials: 'SM', name: 'Santiago Miró', role: 'Dev Full Stack' },
      { initials: 'ML', name: 'Martín La Rosa', role: 'Consultor técnico IA' },
    ],
    blocks: [
      { icon: 'clock', title: 'Timing: velocidad como criterio de éxito', body: 'Al ser una POC, el objetivo es medir la capacidad real del equipo para este tipo de integraciones. La referencia externa es julio 2026 (PP USA), pero el criterio interno es poder mostrar algo funcionando lo antes posible.' },
    ],
    note: { tone: 'danger', label: 'Riesgo a monitorear', text: 'Santi tiene carga activa de otros proyectos en paralelo. Si el sprint de mantenimiento absorbe demasiado, el cronograma de la POC necesita revisarse. Este es el riesgo más concreto del proyecto hoy.' },
  },
  {
    id: 'documentar', group: 'interno', num: '03', icon: 'book',
    title: 'Cómo lo vamos a usar',
    teaser: 'El activo no es solo el código — es el conocimiento de cómo se hizo.',
    lead: [
      'La POC vale como aprendizaje solo si ese aprendizaje queda documentado y disponible. El activo no es solo el código — es el conocimiento de cómo se hizo.',
    ],
    blocks: [
      { icon: 'doc', title: 'Documentación de producto', body: 'Qué flujos funcionan y cuáles no, dónde está el valor real para el usuario, qué decisiones de diseño se tomaron y por qué. Que sirva de referencia cuando venga un proyecto similar.' },
      { icon: 'cpu', title: 'Documentación técnica', body: 'Arquitectura en Google Cloud, frameworks usados, cómo se estructuraron las tools, cómo se midió el costo y performance del LLM. Cualquier miembro del equipo tiene que poder leerlo y replicarlo.' },
      { icon: 'globe', title: 'Activo reutilizable', body: 'Lo que se construya en PPAR puede evolucionar y aplicarse a otros cotizadores del agro. La arquitectura de tools sobre un backend existente es genérica — no está atada a Precision Planting.' },
      { icon: 'shield', title: 'Cobertura de infraestructura', body: 'Azure (Bayer) ya está cubierto. AWS se explora en otro proyecto. Esta POC en Google Cloud completa el mapa de las tres plataformas principales con experiencia real en cada una.' },
    ],
  },
  {
    id: 'ppar', group: 'externo', num: '04', icon: 'globe',
    title: 'PPAR Argentina: qué decimos y qué pedimos',
    teaser: 'Base de datos e interlocutor estratégico — sin revelar de más.',
    lead: [
      'La relación con PP Argentina ya tiene historia. Esta POC la usa como base de datos y como interlocutor estratégico — sin revelar más de lo necesario en el momento incorrecto.',
    ],
    blocks: [
      { tag: 'Qué les decimos', meta: 'Reunión con Luciana · 9 de junio', title: 'Estadísticas y uso de dealers', body: 'El foco de la conversación es estadísticas y uso de dealers — que es exactamente la necesidad que ya manifestaron. No está sobre la mesa hablar de integración con IA todavía. Si el interés es genuino, puede ser una puerta para plantear la línea de exploración en una segunda instancia, de forma natural.' },
      { tag: 'Qué pedimos · Línea 1', title: 'Financiamiento del desarrollo', body: 'Si despertamos interés genuino, ver si PPAR quiere hacerse cargo de este desarrollo como upgrade de la plataforma. No es el objetivo principal, pero es el upside más claro.' },
      { tag: 'Qué pedimos · Línea 2', title: 'Acceso a dealers para entrevistas', body: 'Relevar dolores puntuales en primera persona. Este conocimiento es escalable: sirve para PPAR y para cualquier otro cotizador del agro. Es el activo más valioso que podemos obtener independientemente de lo que decida PPAR.' },
    ],
    note: { tone: 'neutral', text: 'Dos líneas posibles, no excluyentes.' },
  },
  {
    id: 'usa', group: 'externo', num: '05', icon: 'monitor',
    title: 'PP USA: materiales para la presentación',
    teaser: 'Cuatro formatos a considerar, en orden de impacto.',
    lead: [
      'El formato exacto depende de cómo avance la POC y de qué tan técnico sea el interlocutor en USA. Estos son los formatos a considerar, en orden de impacto.',
    ],
    blocks: [
      { rank: '1', title: 'Demo en vivo', body: 'El formato más poderoso. El interlocutor interactúa directamente con la herramienta. Requiere que la POC esté funcional y estable antes de la reunión.' },
      { rank: '2', title: 'Video demo', body: 'Fallback si la demo en vivo es riesgosa. Permite controlar el ritmo y subrayar los momentos clave. Más fácil de enviar antes de la reunión como material introductorio.' },
      { rank: '3', title: 'One pager ejecutivo', body: 'Una hoja: problema, solución, resultado. Para dejar en la reunión o enviar antes. Tiene que funcionar sin contexto previo.' },
      { rank: '4', title: 'Deck de narrative', body: '6 a 8 slides: contexto del negocio, problema del dealer, cómo lo resuelve la IA, arquitectura simplificada, next steps. Orientado a decisores.' },
    ],
    note: { tone: 'brand', label: 'Criterio de éxito para USA', text: 'Que el interlocutor entienda el valor en 10 minutos y que la reunión termine con un «¿cuánto costaría tener esto?». No hay propuesta formal — el objetivo es que la conversación abra la puerta.' },
  },
  {
    id: 'redes', group: 'externo', num: '06', icon: 'megaphone',
    title: 'Otros clientes, leads y redes',
    teaser: 'IA conversacional sobre un cotizador del agro: el activo más portable.',
    lead: [
      'Si construimos un caso funcionando sobre PPAR, tenemos la base para un storytelling que trasciende a Precision Planting: IA conversacional sobre un cotizador del agro. Ese es el activo más portable.',
    ],
    blocks: [
      { icon: 'megaphone', title: 'Contenido para redes', body: 'Casos prácticos, demos cortas, comparativas antes/después del dealer. La línea de webinars para distribuidores del agro ya tiene tracción — esto puede ser combustible directo para esos canales.' },
      { icon: 'users', title: 'Generación de leads', body: 'Distribuidores existentes del agro como primer target. El perfil es el mismo que el dealer de PPAR: alguien que cotiza, hace seguimiento de órdenes y quiere ver sus números sin navegación manual.' },
      { icon: 'cpu', title: 'Lo aprendido como portfolio', body: 'El mismo agentic framework documentado — con los learnings de costo y performance — es el diferencial que Magoya puede mostrar en reuniones comerciales. Ya no es una presentación de PowerPoint: es código funcionando con data real.' },
    ],
    note: { tone: 'amber', label: 'Pregunta abierta para el equipo', text: 'Magoya tiene historia en cotizadores para el agro — un producto propio con materiales, folletería y una lógica de negocio ya validada. Si lo aprendido en PPAR es escalable y la arquitectura de IA puede integrarse desde el arranque, ¿tiene sentido volver a ponerle energía a ese camino? Es un tema para explorar una vez que tengamos los primeros aprendizajes concretos de la POC.' },
  },
];

Object.assign(window, { Icon, SECTIONS, GROUPS });
