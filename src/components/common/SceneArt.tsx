import arkona from '@/assets/icons/arkona-studio.svg'
import awsBadge from '@/assets/icons/aws-cloud-practitioner.png'
import avatar from '@/assets/images/avatar.jpg'
import type { ChapterId } from '@/lib/cv'
import styles from './SceneArt.module.css'

function AgentDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 0 480 380" fill="none">
      <path d="M240 30v316M44 190h392" stroke="#7186f1" strokeOpacity=".36" strokeDasharray="3 7" />
      <path d="M240 96v61m0 73v37m-34 34H106m168 0h100" stroke="#9eafff" strokeWidth="1.5" />
      <path d="m233 149 7 8 7-8m-14 110 7 8 7-8" stroke="#d7ddff" strokeWidth="1.5" />
      <rect x="153" y="46" width="174" height="50" rx="8" fill="#222d70" stroke="#8fa2fd" />
      <text x="240" y="77" className={styles.svgLabel}>
        Terraform
      </text>
      <rect x="110" y="157" width="260" height="73" rx="11" fill="#d9e0ff" />
      <text x="240" y="187" className={styles.svgSmallDark}>
        Amazon Bedrock
      </text>
      <text x="240" y="211" className={styles.svgMain}>
        AgentCore
      </text>
      <rect x="46" y="278" width="120" height="46" rx="7" fill="#222d70" stroke="#8fa2fd" />
      <rect x="180" y="278" width="120" height="46" rx="7" fill="#374bb6" stroke="#a9b8ff" />
      <rect x="314" y="278" width="120" height="46" rx="7" fill="#222d70" stroke="#8fa2fd" />
      <text x="106" y="306" className={styles.svgLabel}>
        Configure
      </text>
      <text x="240" y="306" className={styles.svgLabel}>
        Deploy
      </text>
      <text x="374" y="306" className={styles.svgLabel}>
        Run
      </text>
    </svg>
  )
}

function Orbit() {
  return (
    <svg className={styles.orbit} viewBox="0 0 460 460" fill="none">
      <circle cx="230" cy="230" r="205" stroke="currentColor" strokeDasharray="2 7" />
      <circle cx="230" cy="230" r="158" stroke="currentColor" />
      <circle cx="230" cy="230" r="112" stroke="currentColor" />
      <path d="M25 230h410M230 25v410" stroke="currentColor" strokeDasharray="3 6" />
      <circle cx="388" cy="230" r="4" fill="currentColor" />
      <circle cx="72" cy="230" r="4" fill="currentColor" />
    </svg>
  )
}

const PROFILE_FRAMES = [
  [[0, 318]],
  [
    [0, 119],
    [123, 195],
  ],
  [
    [0, 72],
    [76, 43],
    [123, 104],
    [231, 87],
  ],
  [
    [0, 48],
    [76, 34],
    [123, 67],
    [194, 33],
    [231, 58],
  ],
  [
    [0, 30],
    [123, 38],
    [165, 25],
    [231, 37],
  ],
  [
    [123, 25],
    [231, 19],
  ],
] as const

function ProfileDiagram() {
  const colors = ['#4359db', '#586deb', '#7688f7', '#9eafff', '#bac7ff', '#e3e9ff']

  return (
    <svg className={styles.diagram} viewBox="0 0 420 340" fill="none">
      <path d="M48 274h324M48 74v200" stroke="#a9b7ff" strokeOpacity=".6" strokeDasharray="3 5" />
      {PROFILE_FRAMES.map((row, rowIndex) =>
        row.map(([x, width]) => (
          <rect
            key={`${rowIndex}-${x}`}
            x={51 + x}
            y={242 - 28 * rowIndex}
            width={width}
            height={23}
            rx="3"
            fill={colors[rowIndex]}
          />
        ))
      )}
      <path d="M185 70v186" stroke="#fff" strokeWidth="1.2" strokeDasharray="4 5" opacity=".8" />
      <circle cx="185" cy="57" r="5" fill="#e1e9ff" />
    </svg>
  )
}

function StackDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 0 420 340" fill="none">
      <g stroke="#c1cdff" strokeWidth="1.3">
        <path d="m62 214 148-57 148 57-148 57z" fill="#1e2969" />
        <path d="m62 171 148-57 148 57-148 57z" fill="#33439d" />
        <path d="m62 128 148-57 148 57-148 57z" fill="#7690ff" />
        <path d="M62 128v86m296-86v86M210 185v86" strokeDasharray="3 6" />
        <path d="m129 128 81-31 81 31-81 31z" fill="#dce4ff" />
      </g>
      <circle cx="210" cy="128" r="8" fill="#3043b7" />
    </svg>
  )
}

function ContactMark() {
  return (
    <svg className={styles.diagram} viewBox="0 0 420 340" fill="none">
      <rect
        x="94"
        y="92"
        width="232"
        height="156"
        rx="19"
        fill="#293781"
        stroke="#b8c5ff"
        strokeWidth="1.5"
      />
      <path
        d="m105 107 93 72c7 5 17 5 24 0l93-72M107 231l64-60m142 60-64-60"
        stroke="#dfe6ff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="323" cy="92" r="13" fill="#c6d4ff" stroke="#293781" strokeWidth="3" />
    </svg>
  )
}

const scenes = {
  home: (
    <img
      className={styles.portrait}
      src={avatar}
      alt=""
      width="3024"
      height="4032"
      fetchPriority="high"
    />
  ),
  experience: <AgentDiagram />,
  arkona: (
    <svg className={styles.arkonaMark} viewBox="104 97 818 552">
      <image href={arkona} width="2172" height="724" />
    </svg>
  ),
  career: <ProfileDiagram />,
  certifications: (
    <svg className={styles.credentialMark} viewBox="0 0 600 600">
      <image href={awsBadge} width="600" height="600" />
    </svg>
  ),
  stack: <StackDiagram />,
  contact: <ContactMark />,
}

export default function SceneArt({ chapter }: { chapter: ChapterId }) {
  return (
    <figure className={styles.frame} data-art={chapter} aria-hidden="true">
      <span className={styles.corners} />
      {chapter !== 'home' && <Orbit />}
      <div className={styles.subject}>{scenes[chapter]}</div>
    </figure>
  )
}
