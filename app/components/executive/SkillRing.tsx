/**
 * SkillRing Component - RESPONSIVE VERSION
 *
 * Circular progress indicator with GRADIENT colors
 * Automatically adjusts size based on number of skills
 *
 * Props:
 * - skill: Skill name
 * - level: Skill level (0-100)
 * - color: Primary theme color
 * - size: 'small' | 'medium' | 'large' (optional)
 */

interface SkillRingProps {
  skill: string;
  level: number;
  color: string;
  size?: 'small' | 'medium' | 'large';
}

export default function SkillRing({ skill, level, color, size = 'medium' }: SkillRingProps) {
  // Responsive sizes based on prop
  const sizes = {
    small: { ring: 60, radius: 24, stroke: 6, fontSize: '14px', containerSize: '64px' },
    medium: { ring: 80, radius: 32, stroke: 7, fontSize: '16px', containerSize: '80px' },
    large: { ring: 96, radius: 40, stroke: 8, fontSize: '18px', containerSize: '96px' },
  };

  const config = sizes[size];
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (level / 100) * circumference;

  // Create gradient ID unique to this skill (deterministic for SSR)
  const gradientId = `gradient-${skill.replace(/\s+/g, '-').toLowerCase()}-${color.replace('#', '')}`;

  // Calculate secondary color (lighter version)
  const getSecondaryColor = (hexColor: string) => {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    const lighten = (val: number) => Math.min(255, Math.floor(val + (255 - val) * 0.4));
    return `rgb(${lighten(r)}, ${lighten(g)}, ${lighten(b)})`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* SVG Circle Progress Ring with Gradient */}
      <div style={{ position: 'relative', width: config.containerSize, height: config.containerSize }}>
        <svg
          style={{
            transform: 'rotate(-90deg)',
            width: config.containerSize,
            height: config.containerSize
          }}
        >
          {/* Define gradient */}
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: getSecondaryColor(color), stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Background circle */}
          <circle
            cx={config.ring / 2}
            cy={config.ring / 2}
            r={config.radius}
            stroke="#e5e7eb"
            strokeWidth={config.stroke}
            fill="none"
          />

          {/* Progress circle with GRADIENT */}
          <circle
            cx={config.ring / 2}
            cy={config.ring / 2}
            r={config.radius}
            stroke={`url(#${gradientId})`}
            strokeWidth={config.stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              transition: 'all 0.5s'
            }}
          />
        </svg>

        {/* Percentage text - ALWAYS VISIBLE */}
        <div style={{
          position: 'absolute',
          inset: '0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span
            style={{
              fontSize: config.fontSize,
              fontWeight: 'bold',
              color: color
            }}
          >
            {level}%
          </span>
        </div>
      </div>

      {/* Skill name - responsive text size */}
      <p style={{
        marginTop: '4px',
        fontSize: size === 'small' ? '12px' : '14px',
        fontWeight: '600',
        color: '#374151',
        textAlign: 'center',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {skill}
      </p>
    </div>
  );
}
