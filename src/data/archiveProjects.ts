import { projects } from './projects';

export interface ArchiveProject {
  id: number;
  title: string;
  titleTh: string;
  description: string;
  descriptionTh: string;
  category: string;
  year: string;
  techStack: string[];
  githubUrl: string;
}

const ARCHIVE: ArchiveProject[] = [
  {
    id: 1,
    title: 'RalphGuard',
    titleTh: 'RalphGuard',
    description: 'In-silico irritation and toxicity risk screening platform for reducing animal testing dependency, with interactive formula builder and 3D anatomy visualization.',
    descriptionTh: 'ระบบประเมินความเสี่ยงการระคายเคืองและความเป็นพิษของสารเคมีด้วยแบบจำลองคอมพิวเตอร์ (in-silico) เพื่อลดการทดลองในสัตว์ พร้อม Formula Builder และ 3D Anatomy Visualization',
    category: 'AI & WEB APPLICATION',
    year: '2026',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Three.js',
      'FastAPI',
      'Python',
      'Scikit-learn',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Vercel',
    ],
    githubUrl: 'https://github.com/ThanakhonOonklan/ralphguard',
  },
  {
    id: 2,
    title: 'Thinking Skills Games for Kids',
    titleTh: 'เกมพัฒนาทักษะการคิดสำหรับเด็ก',
    description: 'A web-based interactive educational gaming platform for kids designed to develop analytical thinking, problem-solving, and logical reasoning skills through 7 mini-games.',
    descriptionTh: 'แพลตฟอร์มเกมการศึกษาแบบ Interactive บนเว็บ สำหรับเด็ก พัฒนาทักษะการคิดวิเคราะห์ และการแก้ปัญหาผ่านมินิเกม 7 รูปแบบ',
    category: 'WEB APPLICATION',
    year: '2026',
    techStack: [
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
    ],
    githubUrl: 'https://github.com/ThanakhonOonklan/pbit-nongbrite-project-Frontend_2',
  },
  {
    id: 3,
    title: 'IoT Equipment System',
    titleTh: 'ระบบยืม-คืนอุปกรณ์ IoT',
    description: 'Full-stack IoT equipment borrowing and returning web application with real-time status tracking, user management, and administrative dashboard.',
    descriptionTh: 'ระบบยืม-คืนอุปกรณ์ IoT แบบ Web Application พร้อมติดตามสถานะแบบ Real-time และระบบจัดการผู้ใช้งาน',
    category: 'FULL STACK',
    year: '2025',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'PHP', 'MySQL', 'Supabase', 'Vercel'],
    githubUrl: 'https://github.com/ThanakhonOonklan/iot_equipment_system',
  },
  {
    id: 4,
    title: 'Gym Management System',
    titleTh: 'ระบบจัดการยิม',
    description: 'Comprehensive gym management system with membership tracking, class scheduling, payment processing, and trainer management.',
    descriptionTh: 'ระบบจัดการยิมที่ครบครัน ติดตามสมาชิก จัดตารางเรียน ประมวลผลการชำระเงิน และจัดการเทรนเนอร์',
    category: 'FULL STACK',
    year: '2025',
    techStack: ['Java', 'MySQL'],
    githubUrl: 'https://github.com/ThanakhonOonklan/Gym-Management-System',
  },
  {
    id: 5,
    title: 'C++ Console Mini Games Hub',
    titleTh: 'รวมมินิเกมบนคอนโซลด้วยภาษา C++',
    description: 'A collection of classic console and terminal-based minigames built with C++, including Hangman, Number Guessing, and more, using OOP principles.',
    descriptionTh: 'รวมมินิเกมในเทอร์มินัลที่พัฒนาด้วย C++ ได้แก่ Hangman, เกมทายตัวเลข และอื่นๆ โดยใช้หลักการ OOP',
    category: 'PROGRAMMING',
    year: '2023',
    techStack: ['C++'],
    githubUrl: 'https://github.com/ThanakhonOonklan/cpp-minigames-collection',
  },
  {
    id: 6,
    title: 'ESP32 Gesture Control Robot Car',
    titleTh: 'รถหุ่นยนต์ควบคุมด้วยท่าทางมือ ESP32',
    description: 'Omnidirectional 4-wheel robot car controlled wirelessly via hand gestures using ESP32, MPU6050 accelerometer and gyroscope.',
    descriptionTh: 'รถหุ่นยนต์ Omnidirectional ขับเคลื่อน 4 ล้อ ควบคุมผ่านท่าทางมือด้วย ESP32 และเซนเซอร์ MPU6050 แบบ Wireless',
    category: 'EMBEDDED & IOT',
    year: '2023',
    techStack: ['Arduino', 'C++'],
    githubUrl: 'https://github.com/ThanakhonOonklan/esp32-gesture-car',
  },
  {
    id: 7,
    title: 'Footstep Piezoelectric Energy Harvesting System',
    titleTh: 'ระบบเก็บเกี่ยวพลังงานจากแรงกดก้าวเดินด้วยพีโซอิเล็กทริก',
    description: 'Research and implementation of a piezoelectric energy harvesting system converting footstep vibrations into usable electrical energy with standalone power management.',
    descriptionTh: 'ระบบเก็บเกี่ยวพลังงานจากแรงกดก้าวเดินด้วยวัสดุพีโซอิเล็กทริก แปลงแรงสั่นสะเทือนเป็นพลังงานไฟฟ้า พร้อมวงจรชาร์จและตรวจวัดระดับพลังงาน',
    category: 'RESEARCH & IOT',
    year: '2025',
    techStack: ['Arduino', 'C++'],
    githubUrl: 'https://github.com/ThanakhonOonklan/piezoelectric-energy-harvesting',
  },
];

// Archive id -> featured project id. For these, the stack, repo and year come from
// data/projects.ts so the two lists can't drift; only the archive blurbs live here.
const FEATURED_ID: Record<number, number> = { 1: 5, 2: 1, 3: 2, 6: 3 };

export const archiveProjects: ArchiveProject[] = ARCHIVE.map((a) => {
  const featured = projects.find((p) => p.id === FEATURED_ID[a.id]);
  if (!featured) return a;
  return {
    ...a,
    techStack: featured.techStack,
    githubUrl: featured.githubUrl ?? a.githubUrl,
    year: featured.year,
  };
});
