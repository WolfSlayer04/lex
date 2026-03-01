/**
 * store.js — Store local para pruebas sin backend.
 * Persiste en localStorage. Todas las páginas leen y escriben aquí.
 * 
 * Claves:
 *   lx_abogados    → array de abogados
 *   lx_solicitudes → array de solicitudes (cliente→abogado)
 *   lx_mensajes    → { [convId]: { meta, messages[] } }
 *   lx_documentos  → array de documentos
 */

// ─── Abogados de Mérida ────────────────────────────────────────────────────
const ABOGADOS_MERIDA = [
    {
        id: '1',
        nombre: 'Lic. Roberto Martínez Góngora',
        despacho: 'Bufete Martínez & Asociados',
        titulo: 'Socio Senior — Derecho Civil e Inmobiliario',
        rating: 4.9,
        reviewCount: 124,
        experiencia: '15 años',
        ubicacion: 'Mérida, Yucatán',
        col: 'Paseo de Montejo 462, Col. Centro',
        telefono: '(999) 234-5678',
        license: '4589231',
        college: 'Barra de Abogados de Yucatán',
        especialidades: ['Derecho Civil', 'Derecho Inmobiliario', 'Contratos', 'Amparo'],
        tarifa: '$800 MXN / consulta',
        disponible: true,
        verificado: true,
        iniciales: 'RM',
        color: 'bg-blue-600',
        about: [
            'Especialista en derecho civil e inmobiliario con 15 años de trayectoria en Mérida, Yucatán. Experto en contratos de arrendamiento comercial, compraventa de bienes inmuebles y litigios civiles ante el Poder Judicial del Estado.',
            'He asesorado a más de 300 clientes en el sureste mexicano, con especial énfasis en el mercado inmobiliario de la Zona Metropolitana de Mérida.',
        ],
        education: [
            { degree: 'Licenciatura en Derecho', school: 'Universidad Autónoma de Yucatán (UADY) 2003–2008' },
            { degree: 'Maestría en Derecho Civil', school: 'UNAM Posgrado — Campus Mérida 2010–2012' },
        ],
        services: [
            { nombre: 'Consulta Inicial', desc: 'Evaluación del caso 45 min. Presencial o videollamada.', precio: '$800 MXN' },
            { nombre: 'Redacción de Contrato', desc: 'Elaboración de contratos civiles y mercantiles.', precio: 'Desde $3,500 MXN' },
            { nombre: 'Representación Legal', desc: 'Defensa ante juzgados de Yucatán.', precio: 'A cotizar' },
        ],
        reviews: [
            { nombre: 'Juan Dzul', iniciales: 'JD', time: 'Hace 2 semanas', stars: 5, comment: 'Excelente atención. Me ayudó con el contrato de mi local en el Centro Histórico de Mérida. Muy claro y profesional.' },
            { nombre: 'María Canul', iniciales: 'MC', time: 'Hace 1 mes', stars: 5, comment: 'Lo recomiendo ampliamente. Resolvió mi disputa de arrendamiento rapidísimo sin llegar a juicio.' },
        ],
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAm8dojy6FPOw6bZbPiQRaLQGdU6uxI5X_7FVb3Nlx_EuCBP-0INDtPPeAUuFd2b14W_8q72pEEheJc3mjq6UX2q-gfhmPPWj-6BVJy9v473etCPbJeSIohLQbGakPfwKWJqlVYnafUuPqkWoEUegnlhsNXf7ibLraSJRgflYAJUB5IKpV-8fegfStdUHZWlmlywcjAq2EHuG-4fc-H20E8T9tDNFPAhBIqhvwqp7B5KW4AHN1ml0L-BnF9gm6alRcF6QKr2dDBRxgO',
    },
    {
        id: '2',
        nombre: 'Lic. Ana Patricia Uc Herrera',
        despacho: 'Despacho Uc & Asociados',
        titulo: 'Especialista en Derecho Familiar',
        rating: 4.9,
        reviewCount: 87,
        experiencia: '10 años',
        ubicacion: 'Mérida, Yucatán',
        col: 'Calle 60 No. 432, Col. Centro',
        telefono: '(999) 345-6789',
        license: '3241987',
        college: 'Colegio de Abogados de Yucatán',
        especialidades: ['Derecho Familiar', 'Divorcios', 'Custodia', 'Pensión Alimentaria'],
        tarifa: '$700 MXN / consulta',
        disponible: true,
        verificado: true,
        iniciales: 'AU',
        color: 'bg-rose-600',
        about: [
            'Abogada familiar con 10 años de experiencia en Mérida, Yucatán. Especializada en divorcios de mutuo acuerdo y contenciosos, acuerdos de custodia y pensión alimentaria ante el Tribunal Superior de Justicia del Estado.',
            'He representado a más de 200 familias yucatecas con resultados satisfactorios. Mi enfoque prioriza la mediación y el bienestar de los menores.',
        ],
        education: [
            { degree: 'Licenciatura en Derecho', school: 'Universidad Autónoma de Yucatán 2008–2013' },
            { degree: 'Especialización en Derecho Familiar', school: 'Escuela Nacional de la Judicatura 2015' },
        ],
        services: [
            { nombre: 'Consulta Inicial', desc: 'Evaluación del caso y orientación legal 60 min.', precio: '$700 MXN' },
            { nombre: 'Proceso de Divorcio', desc: 'Acompañamiento completo ante Juzgado Familiar Mérida.', precio: 'Desde $8,000 MXN' },
            { nombre: 'Acuerdo de Custodia', desc: 'Convenio de custodia y pensión alimentaria.', precio: 'A cotizar' },
        ],
        reviews: [
            { nombre: 'Laura Pech', iniciales: 'LP', time: 'Hace 1 semana', stars: 5, comment: 'La Lic. Uc me guió en todo el proceso de divorcio con mucha paciencia. Muy recomendada en Mérida.' },
            { nombre: 'Roberto Moo', iniciales: 'RM', time: 'Hace 3 semanas', stars: 5, comment: 'Resolvió el convenio de custodia de forma muy profesional y rápida. Excelente abogada familiar.' },
        ],
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCorIChdLk0TxNzEymuAmNpi2ja8hM49c39dhGwp7BxKvCg_eBWgvQ2dANXUSDgpnpItPwXzdLzjh8GxCCPyOzzE1cYlZTrmbaJVSpV8gLkqxEqf-VRwPWSr6fvy6VFgznw9Uha6ukCr1oE2IPTGs1d5Kp35Y7EaYgKDEQk-Q0mG6DlrVdiC7JUJP3Fy2GyrkrFDY8wpMsgLffhi5keUgGIOqEMHqoEGx106FCkC-2h65fQIuFpaa_xKUWB0ObDAf-DERFOZDohdQW0',
    },
    {
        id: '3',
        nombre: 'Lic. Carlos Ruiz Cetina',
        despacho: 'Ruiz Cetina Abogados',
        titulo: 'Especialista en Derecho Laboral',
        rating: 4.7,
        reviewCount: 63,
        experiencia: '12 años',
        ubicacion: 'Mérida, Yucatán',
        col: 'Prolongación Montejo 483, Col. Altabrisa',
        telefono: '(999) 456-7890',
        license: '5678901',
        college: 'Barra de Abogados de Yucatán',
        especialidades: ['Derecho Laboral', 'IMSS', 'Despido Injustificado', 'Seguridad Social'],
        tarifa: '$750 MXN / consulta',
        disponible: true,
        verificado: true,
        iniciales: 'CR',
        color: 'bg-emerald-600',
        about: [
            'Especialista en derecho laboral con 12 años de experiencia ante la Junta Local de Conciliación y Arbitraje de Yucatán. Experto en demandas por despido injustificado, cálculo de liquidaciones y conflictos con el IMSS.',
        ],
        education: [
            { degree: 'Licenciatura en Derecho', school: 'Universidad Marista de Mérida 2006–2011' },
        ],
        services: [
            { nombre: 'Consulta Laboral', desc: 'Revisión de tu situación laboral y derechos.', precio: '$750 MXN' },
            { nombre: 'Demanda por Despido', desc: 'Interposición y seguimiento de demanda ante Junta Local.', precio: 'Desde $12,000 MXN' },
        ],
        reviews: [
            { nombre: 'Marcos Tun', iniciales: 'MT', time: 'Hace 2 semanas', stars: 5, comment: 'Recuperé mis 3 meses de salario que me debían. Muy efectivo y conoce perfectamente la Junta de Conciliación de Mérida.' },
        ],
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCB1gZuW4M8Xnvuyp-TKdZYUoMlE0DUglqeX4Y3356ZaNKLSl9Xi7WIf-e3l_w6aPPLiNcHhJ4SJYCGOv2wJIf0egnf3Q_6ECpRAzreOobicK3nCKiMUqWu5pKXdazQOcQWyR3wjh6FHw0i5IAqsIrDD63FrwNgd8qUuZwsSGj-2trNJ88A7unimLBtF6BD7267OBPWXEIoBqTxxdRaP7u3_WZy2LCN76kDbopCEzBJoID735uDO6shu6OKGEYZ8m3dohLeyVjJcRyy',
    },
    {
        id: '4',
        nombre: 'Lic. Jorge Alberto Quijano Pech',
        despacho: 'Quijano & Asociados',
        titulo: 'Defensor Penal Certificado',
        rating: 4.7,
        reviewCount: 35,
        experiencia: '8 años',
        ubicacion: 'Mérida, Yucatán',
        col: 'Av. Itzáes No. 284, Col. Centro',
        telefono: '(999) 567-8901',
        license: '6789012',
        college: 'Colegio de Abogados de Yucatán',
        especialidades: ['Derecho Penal', 'Amparo', 'Juicio Oral', 'Delitos de Tránsito'],
        tarifa: '$900 MXN / consulta',
        disponible: false,
        verificado: true,
        iniciales: 'JQ',
        color: 'bg-violet-600',
        about: [
            'Defensor penal certificado con 8 años de litigio en el Sistema Penal Acusatorio en Yucatán. Especializado en delitos de tránsito, robo, fraude y delitos contra la salud ante el Centro de Justicia Penal de Mérida.',
        ],
        education: [
            { degree: 'Licenciatura en Derecho', school: 'UADY 2010–2015' },
            { degree: 'Certificación en Sistema Penal Acusatorio', school: 'CEEAD 2016' },
        ],
        services: [
            { nombre: 'Consulta Penal', desc: 'Asesoría y evaluación de caso penal urgente.', precio: '$900 MXN' },
            { nombre: 'Defensa en Juicio Oral', desc: 'Representación completa ante Centro de Justicia Penal.', precio: 'A cotizar' },
        ],
        reviews: [
            { nombre: 'Pedro Bacab', iniciales: 'PB', time: 'Hace 1 mes', stars: 5, comment: 'Excelente defensor. Logró la medida cautelar en menos de 24 horas. Muy recomendable para casos urgentes.' },
        ],
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHShVNZ-B4-ZFTnHiBEznt7V62fh5Lv62ryluSXJJG04h9AJpIrODVCkY-tgx-pHNPHWmzMQZbLrfSHVfHU3L8FtKnlEsAyDnPAAwY4pCWgHFpfzo_Jy1_vKU3ucLfNFhh8CVWE_jPryezUpgytH6AbY86gtjlx8vUdK32qrUpiR24uEEIsG7d4w9GQMx_9ac3GnBbzJP71dHuR3spEjByjVFb_pxotbVeiOLhToKwuC4m9OZimKTSiuWnPPJROeQyGDUdBXxv_u-r',
    },
    {
        id: '5',
        nombre: 'Lic. Roberto Dzul Tun',
        despacho: 'Dzul Propiedad Intelectual',
        titulo: 'Especialista en Propiedad Intelectual',
        rating: 4.8,
        reviewCount: 29,
        experiencia: '9 años',
        ubicacion: 'Mérida, Yucatán',
        col: 'Calle 21 No. 306-A, Col. García Ginerés',
        telefono: '(999) 678-9012',
        license: '7890123',
        college: 'Barra de Abogados de Yucatán',
        especialidades: ['Propiedad Intelectual', 'Marcas', 'Patentes', 'Derecho Corporativo'],
        tarifa: '$850 MXN / consulta',
        disponible: true,
        verificado: true,
        iniciales: 'RD',
        color: 'bg-amber-600',
        about: [
            'Especialista en propiedad intelectual con experiencia en trámites ante el IMPI Delegación Sureste en Mérida. Registro de marcas, patentes y modelos de utilidad para empresas del sureste mexicano.',
        ],
        education: [
            { degree: 'Licenciatura en Derecho', school: 'UADY 2009–2014' },
            { degree: 'Maestría en Propiedad Intelectual', school: 'UNAM 2016–2018' },
        ],
        services: [
            { nombre: 'Búsqueda de Antecedentes', desc: 'Verificación de disponibilidad de marca ante IMPI.', precio: '$1,200 MXN' },
            { nombre: 'Registro de Marca', desc: 'Trámite completo ante IMPI hasta obtener registro.', precio: 'Desde $8,500 MXN' },
        ],
        reviews: [
            { nombre: 'Sofía Chan', iniciales: 'SC', time: 'Hace 3 semanas', stars: 5, comment: 'Registró mi marca en tiempo récord. Muy conocedor de los trámites del IMPI en Mérida.' },
        ],
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHD0jsbKV8GX86QLlIuVLr5yLX0M6Oe_GoLWAvOrcrX8JxW2dWrAYANhCWa6huFAjsJbas4P4jUpFxALZrdc-ILSksCxwYSRYx8KykiwRFeWcjYxU5k8LY7cV7VzCEFE8aIEvN5l2sgVEboSwfTTRUN3kgNeqXJ7IgTeqY2neyr-UjmylTzOr9bSvo8G8OXGBemlEa00jIlsgOK-VRKtIPljKCAmYBiJTZ35AEKyoaHF8pp9acGYgPR0P0CZGxuy_0SxXEm-eypIXb',
    },
];

// ─── Solicitudes demo iniciales ────────────────────────────────────────────
const SOLICITUDES_DEMO = [
    {
        id: 'sol-demo-1',
        clienteId: 'demo-cliente-1',
        clienteNombre: 'Ana García López',
        abogadoId: '2',
        abogadoNombre: 'Lic. Ana Patricia Uc Herrera',
        titulo: 'Divorcio Mutuo Acuerdo',
        area: 'Derecho Familiar',
        descripcion: 'Proceso de divorcio de mutuo acuerdo con mi esposo. Tenemos 2 hijos menores y queremos hacer el convenio de custodia compartida. Los bienes a dividir son una casa en Col. Chuburná y dos vehículos.',
        jurisdiccion: 'Mérida, Yucatán',
        urgencia: 'normal',
        budgetMin: '5000',
        budgetMax: '15000',
        partes: ['Carlos Herrera Balam'],
        status: 'pending',
        date: '28 Feb 2026',
        createdAt: new Date('2026-02-28').toISOString(),
        respuestaAbogado: null,
    },
    {
        id: 'sol-demo-2',
        clienteId: 'demo-cliente-1',
        clienteNombre: 'Ana García López',
        abogadoId: '1',
        abogadoNombre: 'Lic. Roberto Martínez Góngora',
        titulo: 'Contrato de Arrendamiento Comercial',
        area: 'Derecho Civil',
        descripcion: 'Necesito la elaboración y revisión de un contrato de arrendamiento para mi local comercial de 300m² en Paseo de Montejo. Incluir cláusulas de renovación automática y garantías.',
        jurisdiccion: 'Mérida, Yucatán',
        urgencia: 'alta',
        budgetMin: '3000',
        budgetMax: '8000',
        partes: ['Inmobiliaria Yucatán S.A. de C.V.'],
        status: 'in_progress',
        date: '06 Oct 2023',
        createdAt: new Date('2023-10-06').toISOString(),
        respuestaAbogado: {
            mensaje: 'He aceptado su caso. Su tarifa es $5,500 MXN. Reunámonos el jueves a las 11 AM en mi despacho en Paseo de Montejo 462.',
            tarifa: '$5,500 MXN',
            fechaRespuesta: '07 Oct 2023',
        },
    },
    {
        id: 'sol-demo-3',
        clienteId: 'demo-cliente-1',
        clienteNombre: 'Ana García López',
        abogadoId: '3',
        abogadoNombre: 'Lic. Carlos Ruiz Cetina',
        titulo: 'Consulta Laboral — Despido Injustificado',
        area: 'Derecho Laboral',
        descripcion: 'Fui despedida sin causa justificada de mi trabajo en empresa de manufactura de Mérida después de 5 años. No me han pagado la liquidación completa.',
        jurisdiccion: 'Mérida, Yucatán',
        urgencia: 'critica',
        budgetMin: '',
        budgetMax: '20000',
        partes: ['Maquilas del Sureste S.A. de C.V.'],
        status: 'done',
        date: '29 Sep 2023',
        createdAt: new Date('2023-09-29').toISOString(),
        respuestaAbogado: {
            mensaje: 'Caso concluido exitosamente. Logramos la liquidación completa + 3 meses de salario adicional.',
            tarifa: '$12,000 MXN',
            fechaRespuesta: '30 Sep 2023',
        },
    },
];

// ─── Mensajes demo iniciales ────────────────────────────────────────────────
const MENSAJES_DEMO = {
    'conv-demo-1': {
        id: 'conv-demo-1',
        solicitudId: 'sol-demo-2',
        clienteId: 'demo-cliente-1',
        abogadoId: '1',
        abogadoNombre: 'Lic. Roberto Martínez Góngora',
        abogadoIniciales: 'RM',
        abogadoColor: 'bg-blue-600',
        abogadoDisponible: true,
        titulo: 'Contrato de Arrendamiento Comercial',
        messages: [
            { id: 1, from: 'abogado', text: '¡Buenos días! He recibido su solicitud sobre el contrato de arrendamiento. He revisado los detalles y tengo disponibilidad para tomar su caso.', time: '9:10 AM', fecha: '06 Oct 2023' },
            { id: 2, from: 'cliente', text: 'Muchas gracias Licenciado. ¿Cuándo podríamos tener una reunión inicial para discutir los detalles?', time: '9:25 AM', fecha: '06 Oct 2023' },
            { id: 3, from: 'abogado', text: 'Podríamos vernos el jueves en mi despacho ubicado en Paseo de Montejo 462, Col. Centro, Mérida. ¿Le parece bien a las 11:00 AM?', time: '9:32 AM', fecha: '06 Oct 2023' },
            { id: 4, from: 'cliente', text: 'Perfecto, el jueves a las 11 me viene bien. ¿Necesito llevar algún documento en particular?', time: '9:35 AM', fecha: '06 Oct 2023' },
            { id: 5, from: 'abogado', text: 'Sí, por favor traiga: escrituras del local, identificación oficial, CURP y RFC. También si tiene el contrato anterior del inquilino, sería de mucha ayuda.', time: '9:41 AM', fecha: '06 Oct 2023' },
            { id: 6, from: 'abogado', text: 'Mi tarifa acordada es de $5,500 MXN por la elaboración completa del contrato. ¿Está de acuerdo?', time: '9:42 AM', fecha: '06 Oct 2023' },
        ],
        unreadCliente: 0,
        unreadAbogado: 0,
    },
    'conv-demo-2': {
        id: 'conv-demo-2',
        solicitudId: 'sol-demo-1',
        clienteId: 'demo-cliente-1',
        abogadoId: '2',
        abogadoNombre: 'Lic. Ana Patricia Uc Herrera',
        abogadoIniciales: 'AU',
        abogadoColor: 'bg-rose-600',
        abogadoDisponible: false,
        titulo: 'Divorcio Mutuo Acuerdo',
        messages: [
            { id: 1, from: 'abogado', text: 'Estimada cliente, he revisado con detenimiento su solicitud de divorcio. Es una situación que manejamos con mucha sensibilidad en nuestro despacho.', time: '10:00 AM', fecha: 'Ayer' },
            { id: 2, from: 'cliente', text: 'Gracias Licenciada. Mi esposo y yo estamos de acuerdo en todo, solo necesitamos el proceso formal.', time: '10:15 AM', fecha: 'Ayer' },
            { id: 3, from: 'abogado', text: 'Entendido. Para iniciar necesitamos: acta de matrimonio original, actas de nacimiento de los hijos, y un inventario de bienes. El trámite ante el Juzgado Familiar de Mérida tarda aproximadamente 45 días hábiles.', time: '10:30 AM', fecha: 'Ayer' },
            { id: 4, from: 'cliente', text: 'Tenemos dos hijos menores. ¿El acuerdo de custodia también lo maneja usted?', time: '10:45 AM', fecha: 'Ayer' },
            { id: 5, from: 'abogado', text: 'Por supuesto, incluyo el convenio de custodia y régimen de visitas en el paquete. Todo ante el Tribunal Superior de Justicia del Estado de Yucatán.', time: '11:00 AM', fecha: 'Ayer' },
        ],
        unreadCliente: 2,
        unreadAbogado: 0,
    },
};

// ─── Helpers ──────────────────────────────────────────────────────────────

function initIfEmpty(key, defaultVal) {
    if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify(defaultVal));
    }
}

function getItem(key) {
    try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
}

function setItem(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
}

// ─── Inicialización (llamar una sola vez) ─────────────────────────────────
export function initStore() {
    initIfEmpty('lx_abogados', ABOGADOS_MERIDA);
    initIfEmpty('lx_solicitudes', SOLICITUDES_DEMO);
    initIfEmpty('lx_mensajes', MENSAJES_DEMO);
    initIfEmpty('lx_documentos', []);
}

// ─── ABOGADOS ──────────────────────────────────────────────────────────────
export function getAbogados() {
    return getItem('lx_abogados') || ABOGADOS_MERIDA;
}

export function getAbogadoById(id) {
    return (getItem('lx_abogados') || ABOGADOS_MERIDA).find((a) => String(a.id) === String(id)) || null;
}

// ─── SOLICITUDES ───────────────────────────────────────────────────────────
export function getSolicitudes() {
    return getItem('lx_solicitudes') || [];
}

export function getSolicitudesByCliente(clienteId) {
    return getSolicitudes().filter((s) => s.clienteId === clienteId);
}

export function getSolicitudesByAbogado(abogadoId) {
    return getSolicitudes().filter((s) => String(s.abogadoId) === String(abogadoId));
}

export function getSolicitudById(id) {
    return getSolicitudes().find((s) => s.id === id) || null;
}

export function addSolicitud(sol) {
    const all = getSolicitudes();
    all.unshift(sol);
    setItem('lx_solicitudes', all);
    return sol;
}

export function updateSolicitud(id, changes) {
    const all = getSolicitudes().map((s) => s.id === id ? { ...s, ...changes } : s);
    setItem('lx_solicitudes', all);
}

export function deleteSolicitud(id) {
    setItem('lx_solicitudes', getSolicitudes().filter((s) => s.id !== id));
}

// ─── MENSAJES ──────────────────────────────────────────────────────────────
export function getMensajes() {
    return getItem('lx_mensajes') || {};
}

export function getMensajesByCliente(clienteId) {
    const all = getMensajes();
    return Object.values(all).filter((c) => c.clienteId === clienteId);
}

export function getMensajesByAbogado(abogadoId) {
    const all = getMensajes();
    return Object.values(all).filter((c) => String(c.abogadoId) === String(abogadoId));
}

export function getConversacion(convId) {
    const all = getMensajes();
    return all[convId] || null;
}

export function getConversacionBySolicitud(solicitudId) {
    const all = getMensajes();
    return Object.values(all).find((c) => c.solicitudId === solicitudId) || null;
}

export function sendMessage(convId, msg) {
    const all = getMensajes();
    if (!all[convId]) return;
    all[convId].messages.push(msg);
    // resetear unread del remitente
    if (msg.from === 'cliente') all[convId].unreadAbogado = (all[convId].unreadAbogado || 0) + 1;
    if (msg.from === 'abogado') all[convId].unreadCliente = (all[convId].unreadCliente || 0) + 1;
    setItem('lx_mensajes', all);
}

export function markConvRead(convId, role) {
    const all = getMensajes();
    if (!all[convId]) return;
    if (role === 'cliente') all[convId].unreadCliente = 0;
    if (role === 'abogado') all[convId].unreadAbogado = 0;
    setItem('lx_mensajes', all);
}

export function createConversacion(conv) {
    const all = getMensajes();
    all[conv.id] = conv;
    setItem('lx_mensajes', all);
}

// ─── Reset (para pruebas) ─────────────────────────────────────────────────
export function resetStore() {
    setItem('lx_abogados', ABOGADOS_MERIDA);
    setItem('lx_solicitudes', SOLICITUDES_DEMO);
    setItem('lx_mensajes', MENSAJES_DEMO);
    setItem('lx_documentos', []);
}
