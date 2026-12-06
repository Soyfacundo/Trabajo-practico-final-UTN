export function PrendaIlustracion({ tipo, color }) {
  if (tipo === "abrigo") {
    return (
      <svg width="110" height="120" viewBox="0 0 110 120" aria-hidden="true">
        <path
          d="M36 16 L55 24 L74 16 L94 34 L86 58 L76 54 L76 104 L34 104 L34 54 L24 58 L16 34 Z"
          fill={color}
          stroke="#2f2a26"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="55" y1="24" x2="55" y2="104" stroke="#f5f0e9" strokeWidth="1.5" />
      </svg>
    );
  }

  if (tipo === "pantalon") {
    return (
      <svg width="110" height="120" viewBox="0 0 110 120" aria-hidden="true">
        <path
          d="M34 16 L76 16 L82 104 L60 104 L55 54 L50 104 L28 104 Z"
          fill={color}
          stroke="#2f2a26"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="35" y1="24" x2="75" y2="24" stroke="#f5f0e9" strokeWidth="1.5" />
      </svg>
    );
  }

  if (tipo === "calzado") {
    return (
      <svg width="120" height="110" viewBox="0 0 120 110" aria-hidden="true">
        <path
          d="M28 28 L58 28 L66 64 L96 72 C102 74 104 82 100 88 L26 88 Z"
          fill={color}
          stroke="#2f2a26"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="24" y1="88" x2="102" y2="88" stroke="#2f2a26" strokeWidth="4" />
      </svg>
    );
  }

  if (tipo === "accesorio") {
    return (
      <svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true">
        <rect
          x="16"
          y="38"
          width="88"
          height="24"
          rx="10"
          fill={color}
          stroke="#2f2a26"
          strokeWidth="2"
        />
        <rect
          x="48"
          y="34"
          width="22"
          height="32"
          rx="3"
          fill="#d9cbb8"
          stroke="#2f2a26"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg width="110" height="120" viewBox="0 0 110 120" aria-hidden="true">
      <path
        d="M38 18 L55 26 L72 18 L92 36 L82 56 L72 48 L72 100 L38 100 L38 48 L28 56 L18 36 Z"
        fill={color}
        stroke="#2f2a26"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="55" y1="26" x2="55" y2="100" stroke="#f5f0e9" strokeWidth="1.5" />
    </svg>
  );
}
