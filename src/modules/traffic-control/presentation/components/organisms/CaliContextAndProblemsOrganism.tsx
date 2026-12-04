import {
  DumbComponentProps,
  defineDumbComponent,
} from '@shared/presentation/contracts/ComponentContracts';
import {
  BadgeAtom,
  ImageCarouselMolecule,
  CarouselSlideItem,
} from '@shared/presentation/ui';

const CALI_REAL_EVIDENCE_SLIDES: readonly CarouselSlideItem[] = [
  {
    id: 'cali-real-1',
    imageUrl: '/images/cali-real-ambulancia-mio.jpg',
    objectPosition: 'center 35%',
    badge: 'FOTO REAL 01 • EMERGENCIAS Y MIO REPRESADOS',
    title: 'Semáforos Apagados Bloquean Ambulancias y Buses del MIO',
    description:
      'Registro real en Cali bajo cielo nublado: con las señales vehiculares completamente sin energía, motociclistas quedan detenidos sobre la cebra, un bus articulado del MIO se atraviesa en el cruce y una ambulancia de Misión Médica pierde minutos vitales.',
    highlightStat: 'Riesgo Vital',
  },
  {
    id: 'cali-real-2',
    imageUrl: '/images/cali-real-improvisacion-dia.jpg',
    objectPosition: 'center 30%',
    badge: 'FOTO REAL 02 • CRUCE SIN SEÑALIZACIÓN',
    title: 'Avance por Improvisación con Semáforo y Contador Apagados',
    description:
      'Incluso a plena luz del día, las luces del semáforo y su temporizador permanecen fuera de servicio. Motocicletas y automóviles cruzan simultáneamente en varios sentidos sobre el paso peatonal sin prioridad definida.',
    highlightStat: '0% Regulación',
  },
  {
    id: 'cali-real-3',
    imageUrl: '/images/cali-real-regulacion-manual.jpg',
    objectPosition: 'center 35%',
    badge: 'FOTO REAL 03 • INTERVENCIÓN EN CALZADA',
    title: 'Congestión de Taxis y Motos Obliga a Regulación Manual',
    description:
      'Con las ópticas vehiculares y el contador regresivo apagados en un cruce de alto flujo, taxis, motociclistas y particulares se entrecruzan, obligando a dirigir el tránsito manualmente en medio de la vía.',
    highlightStat: 'Alto Flujo',
  },
  {
    id: 'cali-real-4',
    imageUrl: '/images/cali-real-hora-pico-tarde.jpg',
    objectPosition: 'center 42%',
    badge: 'FOTO REAL 04 • HORA PICO AL ATARDECER',
    title: 'Semáforos Vehiculares y de Ciclorruta Fuera de Servicio',
    description:
      'En la franja crítica de la tarde (4:30 PM – 6:30 PM), tanto los semáforos vehiculares como los de ciclorruta permanecen apagados, generando embotellamientos y exponiendo a peatones, ciclistas y conductores.',
    highlightStat: 'Hora Pico',
  },
];

export interface CaliContextAndProblemsOrganismData {
  readonly institution: string;
  readonly authors: readonly string[];
  readonly docente: string;
  readonly observationWindow: string;
  readonly sampleRatioText: string;
}

export type CaliContextAndProblemsOrganismProps =
  DumbComponentProps<CaliContextAndProblemsOrganismData>;

/**
 * ORGANISMO DEL MÓDULO (Dumb Component): CaliContextAndProblemsOrganism
 * Diseño amplio (Full-Width) y 100% responsive en celular para explicar el contexto de Cali y los problemas detectados.
 */
export const CaliContextAndProblemsOrganism =
  defineDumbComponent<CaliContextAndProblemsOrganismProps>(
    'organism',
    'traffic-control',
    ({ institution, authors, docente, observationWindow, sampleRatioText }) => {
      return (
        <section
          id="contexto-cali"
          className="sheet-white"
          style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}
        >
          {/* FILA 1: CONTEXTO DE CALI */}
          <div className="split-story-row">
            <div className="split-story-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    color: 'var(--accent-orange)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                  }}
                >
                  01 • Contexto en Santiago de Cali —
                </span>
                <BadgeAtom text="Observación Norte y Oriente" tone="warning" />
              </div>

              <h2 className="editorial-h2">
                ¿Qué está pasando con los semáforos en el Norte y Oriente de Cali?
              </h2>

              <p style={{ color: 'var(--text-body)', fontSize: '1rem', lineHeight: 1.72 }}>
                En las principales arterias viales del <strong>Norte y Oriente de Cali</strong>, la
                movilidad depende de semáforos conectados a la red eléctrica pública tradicional.
                Durante el estudio de campo realizado el <strong>{observationWindow}</strong>, se
                documentó que <strong>{sampleRatioText}</strong>, dejando a automóviles,
                motocicletas, ciclistas, peatones, buses del MIO e incluso ambulancias sin una señal
                clara que indique a quién le corresponde avanzar.
              </p>

              <p style={{ color: 'var(--text-body)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                Sin luces activas ni contadores en servicio, las cebras peatonales quedan invadidas
                y el cruce pasa a depender de la improvisación. Ante la presencia escasa o tardía de
                agentes oficiales de tránsito, la regulación manual en medio de los vehículos —muchas
                veces asumida por ciudadanos a cambio de monedas— se vuelve cotidiana y sumamente
                peligrosa durante las horas pico (4:30 PM a 6:30 PM) y en jornadas nubladas o de
                lluvia.
              </p>

              <div style={{ paddingTop: '4px' }}>
                <a href="#que-es-arduino-solar" className="pill-btn pill-btn--danger">
                  Ver cómo lo resolvemos con Arduino y Paneles Solares →
                </a>
              </div>
            </div>

            <ImageCarouselMolecule
              slides={CALI_REAL_EVIDENCE_SLIDES}
              height="430px"
              accentTone="orange"
              autoPlayIntervalMs={5500}
              captionPosition="below"
              imageFit="contain"
            />
          </div>

          {/* FILA 2: LOS PROBLEMAS QUE TRAE */}
          <div
            id="problemas-cali"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
              paddingTop: '36px',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div style={{ maxWidth: '780px' }}>
              <span
                style={{
                  color: 'var(--accent-orange)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                02 • Consecuencias en la Ciudad
              </span>
              <h3 className="editorial-h2" style={{ marginTop: '8px' }}>
                Los problemas reales que genera un semáforo apagado en Cali
              </h3>
            </div>

            <div className="bento-2col">
              <article className="bento-card-orange">
                <div>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.22)',
                      color: '#ffffff',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                    }}
                  >
                    Hipótesis Principal • Tiempo de Espera
                  </span>
                  <h4 style={{ fontSize: '1.35rem', marginTop: '14px', color: '#ffffff' }}>
                    El tiempo de espera se duplica y las colas colapsan la vía
                  </h4>
                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: 'rgba(255,255,255,0.94)',
                      marginTop: '10px',
                      lineHeight: 1.65,
                    }}
                  >
                    Cuando no hay señal luminosa ni control en un cruce dañado, motos y carros
                    invaden la cebra, buses articulados del MIO quedan atravesados en la intersección
                    y ambulancias pierden minutos críticos. El tiempo medido con cronómetro desde
                    que el último vehículo se detiene en la cola hasta cruzar pasa de ~60 segundos a
                    más de 180 segundos.
                  </p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                    Afecta ambulancias, buses del MIO, motos y particulares
                  </span>
                  <span className="circle-arrow-badge">↗</span>
                </div>
              </article>

              <article className="bento-card-dark">
                <div>
                  <BadgeAtom text="Hipótesis Complementaria • Lluvia y Red Eléctrica" tone="warning" />
                  <h4 style={{ fontSize: '1.35rem', marginTop: '14px', color: '#ffffff' }}>
                    Apagones masivos bajo la lluvia y alto riesgo en la vía
                  </h4>
                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: '#d1d5db',
                      marginTop: '10px',
                      lineHeight: 1.65,
                    }}
                  >
                    Al depender de la red eléctrica convencional, tanto las fallas súbitas bajo la
                    lluvia (+35% más demora sobre asfalto mojado) como los cortes diurnos y al
                    atardecer dejan apagados los semáforos vehiculares y de ciclorruta, exponiendo a
                    peatones, ciclistas y a quienes dirigen el paso manualmente entre los carros.
                  </p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '0.85rem', color: '#a3e635', fontWeight: 700 }}>
                    Vulnerabilidad por dependencia de la red eléctrica
                  </span>
                  <span className="circle-arrow-badge">→</span>
                </div>
              </article>
            </div>
          </div>

          {/* FILA 3: FICHA DEL EQUIPO DE INVESTIGACIÓN */}
          <div className="bento-2col">
            <div className="bento-card-light credit-row-card">
              <div>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                  INSTITUCIÓN UNIVERSITARIA • CALI, COLOMBIA
                </span>
                <h4 style={{ fontSize: '1.08rem', color: 'var(--text-dark)', marginTop: '6px' }}>
                  {institution}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-body)', marginTop: '4px' }}>
                  Docente: {docente} • Asignatura: Introducción a la Ingeniería
                </p>
              </div>
              <span className="circle-arrow-badge">🏛️</span>
            </div>

            <div className="bento-card-light credit-row-card">
              <div>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                  AUTORES DEL ESTUDIO DE CAMPO
                </span>
                <h4 style={{ fontSize: '1.02rem', color: 'var(--text-dark)', marginTop: '6px' }}>
                  {authors.join(' • ')}
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-body)', marginTop: '4px' }}>
                  Metodología cuantitativa: cronómetro, aforo cada 5 min y encuestas en sector.
                </p>
              </div>
              <span className="circle-arrow-badge">📊</span>
            </div>
          </div>
        </section>
      );
    }
  );
