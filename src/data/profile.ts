import type { Lang } from '../i18n/ui';

export interface SkillGroup {
  icon: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  linkLabel: string;
  url: string;
  logo: string;
  logoAlt: string;
}

export interface ProfileData {
  summary: string;
  experience: {
    role: string;
    organization: string;
    period: string;
    bullets: string[];
  };
  education: {
    school: string;
    degree: string;
    period: string;
  };
  skillGroups: SkillGroup[];
  aboutSkillSections: {
    title: string;
    badgeClass: string;
    items: string[];
  }[];
  certifications: Certification[];
  accessibility: string;
  contact: {
    email: string;
    phone: string;
    githubUrl: string;
    githubDisplay: string;
    location: string;
  };
}

const sharedContact = {
  email: 'danghoangquan3201@gmail.com',
  phone: '0961 618 600',
  githubUrl: 'https://github.com/Danny3233',
  githubDisplay: 'github.com/Danny3233',
};

export const profileData: Record<Lang, ProfileData> = {
  vi: {
    summary:
      'Tôi là sinh viên ngành Công nghệ Thông tin tại Trường Đại học Nguyễn Tất Thành, có kinh nghiệm thực hành với các dịch vụ AWS Cloud, kiến trúc serverless và tích hợp AI. Tôi quen thuộc với các dịch vụ cốt lõi của AWS, Amazon Bedrock, Python, C#, .NET Core, FastAPI, TensorFlow và MediaPipe. Hiện tôi đang tìm kiếm cơ hội Thực tập sinh AI Engineer hoặc Cloud Engineer để áp dụng kiến thức chuyên môn vào các dự án thực tế và tiếp tục phát triển kỹ năng về hạ tầng cloud cũng như ứng dụng AI.',
    experience: {
      role: 'Cloud Engineer Trainee',
      organization: 'Amazon Web Services Vietnam – First Cloud AI Journey',
      period: 'Tháng 3/2026 – Tháng 6/2026',
      bullets: [
        'Thiết kế và triển khai kiến trúc cloud serverless sử dụng các dịch vụ AWS gồm IAM, EC2, S3, API Gateway, Lambda, DynamoDB và RDS.',
        'Áp dụng các phương pháp bảo mật tốt nhất bằng cách cấu hình IAM roles và permissions chi tiết, bảo mật các API endpoints theo Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege).',
        'Xây dựng và kiểm thử các luồng xử lý cloud end-to-end tích hợp Amazon Bedrock cho các tác vụ suy luận AI (AI inference), chú trọng tối ưu độ trễ và chi phí vận hành.',
      ],
    },
    education: {
      school: 'Trường Đại học Nguyễn Tất Thành (Nguyen Tat Thanh University)',
      degree: 'Cử nhân Công nghệ Thông tin (Bachelor of Information Technology)',
      period: 'Tháng 10/2022 – Tháng 12/2026 (Dự kiến)',
    },
    skillGroups: [
      {
        icon: '☁️',
        title: 'Cloud & DevOps',
        subtitle: 'AWS Serverless & Infrastructure',
        items: ['AWS (API Gateway, Lambda, EC2, S3, DynamoDB, RDS, IAM)', 'Docker', 'Linux', 'Git'],
      },
      {
        icon: '🤖',
        title: 'AI & Computer Vision',
        subtitle: 'Cloud AI & Vision Models',
        items: ['Amazon Bedrock', 'TensorFlow', 'MediaPipe'],
      },
      {
        icon: '⚡',
        title: 'Programming & Backend',
        subtitle: 'Languages & Web Frameworks',
        items: ['Python', 'C#', '.NET Core', 'ASP.NET', 'FastAPI', 'C++', 'PHP'],
      },
      {
        icon: '🗄️',
        title: 'Databases & Languages',
        subtitle: 'Databases & English',
        items: ['Microsoft SQL Server', 'MySQL', 'MongoDB', 'Tiếng Anh (Intermediate)'],
      },
    ],
    aboutSkillSections: [
      {
        title: 'Cloud & DevOps',
        badgeClass: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
        items: [
          'AWS (API Gateway, Lambda, EC2, S3, DynamoDB, RDS, IAM, Amazon Bedrock)',
          'Docker',
          'Linux',
          'Git',
        ],
      },
      {
        title: 'AI & Computer Vision',
        badgeClass: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
        items: ['Amazon Bedrock', 'TensorFlow', 'MediaPipe'],
      },
      {
        title: 'Ngôn ngữ lập trình & Backend Frameworks',
        badgeClass: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
        items: ['Python', 'C#', '.NET / .NET Core', 'ASP.NET', 'FastAPI', 'C++', 'PHP'],
      },
      {
        title: 'Cơ sở dữ liệu',
        badgeClass: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300',
        items: ['Microsoft SQL Server', 'MySQL', 'MongoDB'],
      },
      {
        title: 'Kỹ năng bổ sung & Ngoại ngữ',
        badgeClass: 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200',
        items: [
          'Problem Solving',
          'Self-Learning & Research',
          'Adaptability',
          'Time Management',
          'Written Communication',
          'Tiếng Anh (Intermediate)',
        ],
      },
    ],
    certifications: [
      {
        title: 'Google AI Essentials',
        issuer: 'Google',
        date: 'Tháng 5/2025',
        linkLabel: 'Xác minh chứng chỉ',
        url: 'https://www.coursera.org/account/accomplishments/verify/V4AMUBKHJXMB',
        logo: '/images/google-logo.svg',
        logoAlt: 'Logo Google',
      },
      {
        title: 'Certificate of Achievement',
        issuer: 'NTT Interlingual Institute of Education, Trường Đại học Nguyễn Tất Thành',
        date: 'Tháng 12/2024',
        linkLabel: 'Xem chứng chỉ',
        url: 'https://drive.google.com/file/d/10qNDcM2VKWbyjbngr1cwKWRn4BT_eoVR/view',
        logo: '/images/niie-logo.jpg',
        logoAlt: 'Logo NIIE - Đại học Nguyễn Tất Thành',
      },
    ],
    accessibility:
      'Ứng viên Điếc (Deaf candidate). Phương thức giao tiếp chính: giao tiếp bằng văn bản (written communication) và Ngôn ngữ ký hiệu Việt Nam (VNSL). Trong phỏng vấn và cộng tác công việc, email, chat và tài liệu viết là hình thức được ưu tiên; luôn sẵn sàng trao đổi về phương thức giao tiếp phù hợp để phối hợp hiệu quả cùng đội ngũ.',
    contact: {
      ...sharedContact,
      location: 'TP. Hồ Chí Minh, Việt Nam',
    },
  },
  en: {
    summary:
      'Information Technology student at Nguyen Tat Thanh University with hands-on experience in AWS cloud services, serverless architecture, and AI integration. Familiar with AWS core services, Amazon Bedrock, Python, C#, .NET Core, FastAPI, TensorFlow, and MediaPipe. Seeking an AI Engineer or Cloud Engineer Internship to apply technical knowledge, contribute to practical projects, and continue developing skills in cloud infrastructure and AI-powered applications.',
    experience: {
      role: 'Cloud Engineer Trainee',
      organization: 'Amazon Web Services Vietnam – First Cloud AI Journey',
      period: 'March 2026 – June 2026',
      bullets: [
        'Designed and deployed serverless cloud architectures using AWS services including IAM, EC2, S3, API Gateway, Lambda, DynamoDB, and RDS.',
        'Applied security best practices by configuring granular IAM roles and permissions and securing API endpoints according to the Principle of Least Privilege.',
        'Built and tested end-to-end cloud workflows integrating Amazon Bedrock for AI inference tasks, with attention to latency and operational cost.',
      ],
    },
    education: {
      school: 'Nguyen Tat Thanh University',
      degree: 'Bachelor of Information Technology',
      period: 'October 2022 – December 2026 (Expected)',
    },
    skillGroups: [
      {
        icon: '☁️',
        title: 'Cloud & DevOps',
        subtitle: 'AWS Serverless & Infrastructure',
        items: ['AWS (API Gateway, Lambda, EC2, S3, DynamoDB, RDS, IAM)', 'Docker', 'Linux', 'Git'],
      },
      {
        icon: '🤖',
        title: 'AI & Computer Vision',
        subtitle: 'Cloud AI & Vision Models',
        items: ['Amazon Bedrock', 'TensorFlow', 'MediaPipe'],
      },
      {
        icon: '⚡',
        title: 'Programming & Backend',
        subtitle: 'Languages & Web Frameworks',
        items: ['Python', 'C#', '.NET Core', 'ASP.NET', 'FastAPI', 'C++', 'PHP'],
      },
      {
        icon: '🗄️',
        title: 'Databases & Languages',
        subtitle: 'Databases & English',
        items: ['Microsoft SQL Server', 'MySQL', 'MongoDB', 'English (Intermediate)'],
      },
    ],
    aboutSkillSections: [
      {
        title: 'Cloud & DevOps',
        badgeClass: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
        items: [
          'AWS (API Gateway, Lambda, EC2, S3, DynamoDB, RDS, IAM, Amazon Bedrock)',
          'Docker',
          'Linux',
          'Git',
        ],
      },
      {
        title: 'AI & Computer Vision',
        badgeClass: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
        items: ['Amazon Bedrock', 'TensorFlow', 'MediaPipe'],
      },
      {
        title: 'Programming & Backend Frameworks',
        badgeClass: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
        items: ['Python', 'C#', '.NET / .NET Core', 'ASP.NET', 'FastAPI', 'C++', 'PHP'],
      },
      {
        title: 'Databases',
        badgeClass: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300',
        items: ['Microsoft SQL Server', 'MySQL', 'MongoDB'],
      },
      {
        title: 'Additional Skills & Languages',
        badgeClass: 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200',
        items: [
          'Problem Solving',
          'Self-Learning & Research',
          'Adaptability',
          'Time Management',
          'Written Communication',
          'English (Intermediate)',
        ],
      },
    ],
    certifications: [
      {
        title: 'Google AI Essentials',
        issuer: 'Google',
        date: 'May 2025',
        linkLabel: 'Certificate verification',
        url: 'https://www.coursera.org/account/accomplishments/verify/V4AMUBKHJXMB',
        logo: '/images/google-logo.svg',
        logoAlt: 'Google logo',
      },
      {
        title: 'Certificate of Achievement',
        issuer: 'NTT Interlingual Institute of Education, Nguyen Tat Thanh University',
        date: 'December 2024',
        linkLabel: 'View certificate',
        url: 'https://drive.google.com/file/d/10qNDcM2VKWbyjbngr1cwKWRn4BT_eoVR/view',
        logo: '/images/niie-logo.jpg',
        logoAlt: 'NIIE - Nguyen Tat Thanh University logo',
      },
    ],
    accessibility:
      'Deaf candidate. Primary communication methods: written communication and Vietnamese Sign Language (VNSL). For interviews and workplace collaboration, email, chat, and written documentation are preferred. Open to discussing accessible communication arrangements that support effective teamwork.',
    contact: {
      ...sharedContact,
      location: 'Ho Chi Minh City, Vietnam',
    },
  },
};
