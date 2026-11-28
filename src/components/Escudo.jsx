import { useId } from 'react';

const FORMA = 'M10 6H90V60C90 90 70 108 50 116C30 108 10 90 10 60Z';

function Patron({ tipo, color }) {
  switch (tipo) {
    case 'bandas':
      return <rect x="38" y="0" width="24" height="120" fill={color} />;
    case 'mitades':
      return <rect x="50" y="0" width="50" height="120" fill={color} />;
    case 'franja':
      return <polygon points="0,78 100,28 100,58 0,108" fill={color} />;
    case 'cruz':
      return (
        <>
          <rect x="42" y="0" width="16" height="120" fill={color} />
          <rect x="0" y="34" width="100" height="16" fill={color} />
        </>
      );
    case 'aros':
      return (
        <>
          <rect x="0" y="24" width="100" height="16" fill={color} />
          <rect x="0" y="66" width="100" height="16" fill={color} />
        </>
      );
    case 'chevron':
      return <polygon points="0,36 50,70 100,36 100,56 50,90 0,56" fill={color} />;
    default:
      return null;
  }
}

// Escudo vectorial del equipo. Si no se pasa equipo, dibuja un escudo vacío.
export default function Escudo({ equipo, tamano = 56 }) {
  const uid = `escudo${useId().replace(/:/g, '')}`;
  const alto = Math.round(tamano * 1.2);

  if (!equipo) {
    return (
      <svg width={tamano} height={alto} viewBox="0 0 100 120" aria-hidden="true" className="escudo escudo--vacio">
        <path d={FORMA} fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="9 7" />
      </svg>
    );
  }

  const [primario, secundario] = equipo.colores;
  return (
    <svg
      width={tamano}
      height={alto}
      viewBox="0 0 100 120"
      role="img"
      aria-label={`Escudo de ${equipo.nombre}`}
      className="escudo"
    >
      <defs>
        <clipPath id={uid}>
          <path d={FORMA} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid})`}>
        <rect width="100" height="120" fill={primario} />
        <Patron tipo={equipo.patron} color={secundario} />
      </g>
      <path d={FORMA} fill="none" stroke="#13241B" strokeWidth="5" strokeLinejoin="round" />
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif"
        fontWeight="700"
        fontSize="30"
        fill="#fff"
        stroke="#13241B"
        strokeWidth="5"
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {equipo.abreviatura}
      </text>
    </svg>
  );
}
