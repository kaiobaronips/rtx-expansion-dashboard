// Ícones do design system Attio (Figma) — extraídos como SVG vetorial.
// API compatível com lucide-react: aceitam `className` (use h-* w-* text-* do Tailwind).
// O stroke usa currentColor, então herdam a cor via classes text-*.

type IconProps = { className?: string }

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
}

/** Attio outline/arrow-right — chevron › (expandir / próximo) */
export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M9 6L15 12L9 18" />
    </svg>
  )
}

/** Attio outline/arrow-down — chevron ⌄ (recolher / abrir) */
export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 9L12 15L18 9" />
    </svg>
  )
}

/** Attio outline/arrow-tr — seta diagonal ↗ (navegar / abrir destino) */
export function ArrowTr({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.00005 19L19 5.99996M6.52005 5.99996H19V18.48" />
    </svg>
  )
}

/** Attio outline/cancel — × (fechar / remover) */
export function Cancel({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.75736 17.2426L12 12M17.2426 6.75736L12 12M12 12L6.75736 6.75736M12 12L17.2426 17.2426" />
    </svg>
  )
}

/** Attio outline/chart — gráfico de barras */
export function Chart({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M16.8851 2.57073H7.11362C4.86503 2.57073 3.04219 4.48951 3.04219 6.85645V17.1422C3.04219 19.5091 4.86503 21.4279 7.11362 21.4279H16.8851C19.1337 21.4279 20.9565 19.5091 20.9565 17.1422V6.85645C20.9565 4.48951 19.1337 2.57073 16.8851 2.57073Z" />
      <path d="M7.8656 9.80566V16.3511" />
      <path d="M12 7.64803V16.3753" />
      <path d="M16.1321 11.9994V16.363" />
    </svg>
  )
}

/** Attio outline/grid — grid (dashboard / visão geral) */
export function Grid({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12.0001 3H9.54554C7.25442 3.00001 6.10885 3.00001 5.23375 3.44589C4.464 3.83811 3.83817 4.46394 3.44595 5.2337C3.00007 6.1088 3.00007 7.25437 3.00007 9.54551V14.4546C3.00007 16.7458 3.00007 17.8912 3.44595 18.7664C3.83817 19.5361 4.464 20.162 5.23376 20.5541C6.10885 21 7.25442 21 9.54555 21H12.0001M12.0001 3H14.4547C16.7457 3 17.8913 3 18.7664 3.44589C19.5362 3.83811 20.1621 4.46394 20.5542 5.2337C21.0001 6.1088 21.0001 7.25437 21.0001 9.5455V14.4546C21.0001 16.7456 21.0001 17.8912 20.5542 18.7664C20.1621 19.5361 19.5362 20.162 18.7664 20.5541C17.8913 21 16.7458 21 14.4547 21H12.0001M12.0001 3V21" />
      <path d="M12 14.3579H3.04285" />
      <path d="M20.9578 9.6433H12.0007" />
    </svg>
  )
}
