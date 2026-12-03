import { defaultFaq } from "./faq";
import type { AlbumPhoto, BlogPost, Member, NewsItem, Project, Publication, SiteContent } from "./types";

export const mockMembers: Member[] = [
  {
    id: "director",
    name: "Kang-Hyun Ryu",
    koreanName: "Ryu Kang-Hyun",
    category: "Director",
    role: "Lab Director",
    email: "khryu@kist.re.kr",
    location: "KIST L8 Building, Seoul, Republic of Korea",
    interests: ["3D Vision", "Human Motion", "Vision-Language", "Medical Imaging"],
    bioSections: [
      {
        title: "Education",
        items: [
          {
            period: "2013-2019",
            text: "Ph.D. in Computer Science, [Institution Name]",
            detail: "Dissertation: 3D Human Perception and Motion Understanding"
          },
          { period: "2011-2013", text: "M.S. in Electrical and Computer Engineering, [Institution Name]" },
          { period: "2007-2011", text: "B.S. in Electrical and Computer Engineering, [Institution Name]" }
        ]
      },
      {
        title: "Experience",
        items: [
          {
            period: "2022-Present",
            text: "Principal Investigator, Neural Vision Algorithm Lab",
            detail: "Intelligence & Interaction Research Center, Korea Institute of Science and Technology (KIST)"
          },
          {
            period: "2019-2022",
            text: "Senior Researcher, [Previous Institution / Company]",
            detail: "Computer vision and perception systems for autonomous applications"
          }
        ]
      },
      {
        title: "Research Interests",
        items: [
          {
            text: "3D computer vision, human pose and motion understanding, vision-language multi-modal learning, and the application of perception systems to robotics and medical imaging."
          }
        ]
      },
      {
        title: "Honors & Awards",
        items: [
          { text: "Best Paper Award, [Conference Name], 20XX" },
          { text: "Excellent Researcher Award, KIST, 20XX" }
        ]
      }
    ]
  },
  {
    id: "sumin-cho",
    name: "Sumin Cho",
    koreanName: "Cho Sumin",
    category: "MS-PhD",
    degree: "B.S., Hanyang University",
    email: "sumin.cho@kist.re.kr",
    interests: ["Medical Image Registration"]
  },
  {
    id: "yongjun-kim",
    name: "Yongjun Kim",
    koreanName: "Kim Yongjun",
    category: "MS",
    degree: "B.S., Ajou University",
    email: "yongjun.kim@kist.re.kr",
    interests: ["3D-Vision", "Multi-Modal"]
  },
  {
    id: "seoa-kim",
    name: "Seoa Kim",
    koreanName: "Kim Seoa",
    category: "MS",
    degree: "B.S., Sogang University",
    email: "seoa.kim@kist.re.kr",
    interests: ["3D-Vision", "Medical Image Processing"]
  },
  {
    id: "yeonjae-jeong",
    name: "Yeonjae Jeong",
    koreanName: "Jeong Yeonjae",
    category: "MS",
    degree: "B.S., Soongsil University",
    email: "yeonjae.jeong@kist.re.kr",
    interests: ["Vision-Language", "Multi-Modal Learning"]
  },
  {
    id: "dongyeop-kang",
    name: "Dongyeop Kang",
    koreanName: "Kang Dongyeop",
    category: "MS",
    degree: "B.S., SangMyung University",
    email: "dongyeop.kang@kist.re.kr",
    interests: ["3D-Vision", "Pattern Recognition"]
  },
  {
    id: "hyeonjin-goh",
    name: "Hyeonjin Goh",
    koreanName: "Goh Hyeonjin",
    category: "Undergraduate",
    degree: "B.S., KyungHee University",
    email: "hyeonjin.goh@kist.re.kr",
    interests: ["3D-Vision", "Visual Reasoning"]
  },
  {
    id: "chanyoung-kim",
    name: "Chanyoung Kim",
    koreanName: "Kim Chanyoung",
    category: "Undergraduate",
    degree: "B.S., Soongsil University",
    email: "chanyoung.kim@kist.re.kr",
    interests: ["Robot-Vision"]
  },
  {
    id: "ishita",
    name: "Ishita",
    category: "Undergraduate",
    degree: "Undergraduate",
    email: "ishita@kist.re.kr",
    interests: ["Medical Image Analysis"]
  }
];

export const mockPublications: Publication[] = [
  {
    id: "robust-3d-human-pose",
    year: 2026,
    type: "Journal",
    scope: "International",
    status: "Under Review",
    title: "Robust 3D Human Pose Estimation for Real-World Applications",
    authors: "Kim, Y.-J., Ryu, K.-H.",
    venue: "IEEE Transactions on Pattern Analysis (submitted)"
  },
  {
    id: "vl-medical-image",
    year: 2025,
    type: "Conference",
    scope: "Domestic",
    title: "Vision-Language Alignment for Medical Image Interpretation",
    authors: "Jeong, Y.-J., Kim, S.-A., Ryu, K.-H.",
    venue: "Korean Society of Medical Imaging, Fall Conference"
  },
  {
    id: "agricultural-robotics",
    year: 2025,
    type: "Conference",
    scope: "Domestic",
    title: "Real-Time Detection and Tracking for Agricultural Robotics",
    authors: "Kang, D.-Y., Goh, H.-J., Ryu, K.-H.",
    venue: "2025 Korea Science and Technology Festival"
  },
  {
    id: "pose-tracking-patent",
    year: 2025,
    type: "Patent",
    scope: "Domestic",
    status: "Filed",
    title: "Method and System for Real-Time 3D Pose Tracking Using Multi-Modal Sensors",
    authors: "Ryu, K.-H.",
    venue: "Korean Intellectual Property Office"
  }
];

export const mockProjects: Project[] = [
  {
    id: "tomato-robot",
    year: 2025,
    title: "Robotic End-Effector & Remote Pilot",
    venue: "2025 Korea Science and Technology Festival",
    keywords: ["Computer Vision", "Deep Learning", "Robotics"],
    description: [
      "Developed real-time tomato detection and tracking system",
      "Implemented robotic control system for precise manipulation",
      "Created user interface for remote operation"
    ],
    githubUrl: "https://github.com/NVA-Lab/tomato-robot"
  }
];

export const mockNews: NewsItem[] = [
  {
    id: "news-2026-07",
    date: "2026-07-01",
    headline: "Paper accepted: Robust 3D Human Pose Estimation for Real-World Applications"
  },
  {
    id: "news-2025-11",
    date: "2025-11-01",
    headline: "Awarded at the 2025 Korea Science and Technology Festival for the tomato-robot project"
  },
  {
    id: "news-2025-09",
    date: "2025-09-01",
    headline: "New students joined Neural Vision Algorithm Lab"
  }
];

export const mockAlbumPhotos: AlbumPhoto[] = [
  {
    id: "album-2026-03",
    photoUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    date: "2026-03-15",
    caption: "Spring lab meeting and project updates."
  },
  {
    id: "album-2026-01",
    photoUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    date: "2026-01-20",
    caption: "Team workshop on 3D vision pipelines."
  },
  {
    id: "album-2025-11",
    photoUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    date: "2025-11-08",
    caption: "2025 Korea Science and Technology Festival demo day."
  },
  {
    id: "album-2025-09",
    photoUrl: "https://images.unsplash.com/photo-1517245386807-bb43d82ceedd?auto=format&fit=crop&w=900&q=80",
    date: "2025-09-01",
    caption: "Welcome dinner for new lab members."
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "blog-2026-07",
    date: "2026-07-01",
    title: "Paper update: Robust 3D Human Pose Estimation",
    body: "Our latest work on robust 3D human pose estimation has been submitted. We share the motivation, method overview, and next steps for real-world deployment."
  },
  {
    id: "blog-2025-11",
    date: "2025-11-01",
    title: "Festival demo recap: tomato-robot project",
    body: "We showcased the tomato-robot system at the 2025 Korea Science and Technology Festival and received great feedback on real-time perception and control."
  }
];

export const mockSiteContent: SiteContent = {
  about: {
    body:
      "Welcome to Neural Vision Algorithm Lab. We focus on Computer Vision and Artificial Intelligence, developing robust perception systems for real-world, human-centered applications - established September 2022 at KIST, Seoul."
  },
  researchAreas: [
    {
      id: "research-3d-vision",
      title: "3D Vision",
      body: "Human pose & scene understanding",
      tone: "blue",
      order: 1
    },
    {
      id: "research-vision-language",
      title: "Vision-Language",
      body: "Multi-modal learning",
      tone: "red",
      order: 2
    },
    {
      id: "research-medical-imaging",
      title: "Medical Imaging",
      body: "Registration & analysis",
      tone: "gold",
      order: 3
    },
    {
      id: "research-robotics",
      title: "Robotics",
      body: "Human-robot interaction",
      tone: "blue",
      order: 4
    }
  ],
  contact: {
    address: "Korea Institute of Science and Technology (KIST)\n5, Hwarang-ro 14-gil, Seongbuk-gu\nSeoul, Republic of Korea\nKIST L8 Building",
    directorName: "Kang-Hyun Ryu",
    directorRole: "Lab Director",
    directorEmail: "khryu@kist.re.kr"
  },
  faq: defaultFaq
};
