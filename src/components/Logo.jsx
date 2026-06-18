export default function Logo({ className = '', size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Grote vleugel – diagonale sweep van linksonder naar rechtsboven */}
      <polygon
        points="8,58 28,38 55,18 92,6 90,24 58,36 30,52 12,66"
        fill="white"
      />

      {/* Kop + snavel – puntig naar rechts */}
      <polygon
        points="86,4 100,14 96,28 84,20"
        fill="white"
      />

      {/* Staartveer 1 – blauw, waaiert linksonder */}
      <polygon
        points="10,64 24,58 12,80 2,76"
        fill="#3b82f6"
      />

      {/* Staartveer 2 – cyaan, uiterste tip */}
      <polygon
        points="4,74 14,72 4,86 -2,84"
        fill="#06b6d4"
      />
    </svg>
  )
}
