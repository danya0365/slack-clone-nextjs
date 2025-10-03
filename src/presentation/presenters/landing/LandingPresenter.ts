import type { Metadata } from "next";

export interface LandingFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface LandingPricingPlan {
  name: string;
  thaiName: string;
  description: string;
  price: number;
  period: string;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
  buttonVariant: "primary" | "secondary" | "outline";
}

export interface LandingStats {
  value: string;
  label: string;
}

export interface LandingViewModel {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
    userCount: string;
  };
  features: LandingFeature[];
  pricing: {
    badge: string;
    title: string;
    description: string;
    plans: LandingPricingPlan[];
  };
  about: {
    badge: string;
    title: string;
    description: string;
    mission: {
      title: string;
      paragraphs: string[];
    };
    stats: LandingStats[];
    values: {
      icon: React.ReactNode;
      title: string;
      description: string;
    }[];
  };
  cta: {
    title: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
  };
}

/**
 * Presenter for Landing page
 * Follows Clean Architecture with proper separation of concerns
 */
export class LandingPresenter {
  /**
   * Get view model for the landing page
   */
  async getViewModel(): Promise<LandingViewModel> {
    // In a real app, this data might come from a CMS or database
    return {
      hero: {
        badge: "🚀 แพลตฟอร์มแชทยุคใหม่",
        title: "สื่อสารกับทีม",
        subtitle: "อย่างมีประสิทธิภาพ",
        description:
          "แชทแบบเรียลไทม์ แชร์ไฟล์ วิดีโอคอล และทำงานร่วมกันได้อย่างราบรื่น ทุกที่ทุกเวลา",
        primaryCTA: "เริ่มใช้งานฟรี",
        secondaryCTA: "ดูวิดีโอ",
        userCount: "10,000+",
      },
      features: [],
      pricing: {
        badge: "แพ็คเกจ",
        title: "เลือกแพ็คเกจที่เหมาะกับคุณ",
        description: "ราคาที่คุ้มค่า พร้อมฟีเจอร์ครบครัน",
        plans: [
          {
            name: "Free",
            thaiName: "ฟรี",
            description: "สำหรับทีมเล็ก",
            price: 0,
            period: "/เดือน",
            features: [
              "ผู้ใช้งานสูงสุด 10 คน",
              "พื้นที่เก็บข้อมูล 1 GB",
              "แชทเรียลไทม์",
              "การแชร์ไฟล์พื้นฐาน",
            ],
            buttonText: "เริ่มใช้งาน",
            buttonVariant: "outline",
          },
          {
            name: "Pro",
            thaiName: "Pro",
            description: "สำหรับทีมขนาดกลาง",
            price: 299,
            period: "/เดือน",
            features: [
              "ผู้ใช้งานสูงสุด 50 คน",
              "พื้นที่เก็บข้อมูล 100 GB",
              "วิดีโอคอลไม่จำกัด",
              "การแชร์หน้าจอ",
              "AI Assistant",
            ],
            highlighted: true,
            buttonText: "เริ่มทดลองใช้",
            buttonVariant: "primary",
          },
          {
            name: "Enterprise",
            thaiName: "Enterprise",
            description: "สำหรับองค์กรขนาดใหญ่",
            price: 999,
            period: "/เดือน",
            features: [
              "ผู้ใช้งานไม่จำกัด",
              "พื้นที่เก็บข้อมูลไม่จำกัด",
              "ฟีเจอร์ Pro ทั้งหมด",
              "การสนับสนุนแบบ 24/7",
              "การปรับแต่งเฉพาะองค์กร",
            ],
            buttonText: "ติดต่อเรา",
            buttonVariant: "secondary",
          },
        ],
      },
      about: {
        badge: "เกี่ยวกับเรา",
        title: "พันธกิจของเรา",
        description: "สร้างแพลตฟอร์มการสื่อสารที่ดีที่สุดสำหรับทุกคน",
        mission: {
          title: "เราคือใคร?",
          paragraphs: [
            "ChatApp เกิดจากความตั้งใจที่จะสร้างเครื่องมือสื่อสารที่ทำให้การทำงานเป็นทีมง่ายขึ้น ไม่ว่าจะเป็นองค์กรขนาดเล็กหรือองค์กรขนาดใหญ่",
            "เราเชื่อว่าการสื่อสารที่ดีเป็นกุญแจสำคัญในการสร้างทีมที่แข็งแกร่ง และเราอยากเป็นส่วนหนึ่งในความสำเร็จของคุณ",
          ],
        },
        stats: [
          { value: "10K+", label: "ผู้ใช้งาน" },
          { value: "500+", label: "องค์กร" },
          { value: "99.9%", label: "Uptime" },
          { value: "24/7", label: "Support" },
        ],
        values: [],
      },
      cta: {
        title: "พร้อมเริ่มต้นแล้วหรือยัง?",
        description: "เข้าร่วมกับเราวันนี้และสัมผัสประสบการณ์การแชทที่ดีที่สุด",
        primaryCTA: "เริ่มใช้งานฟรี",
        secondaryCTA: "ติดต่อฝ่ายขาย",
      },
    };
  }

  /**
   * Generate metadata for the landing page
   */
  async generateMetadata(): Promise<Metadata> {
    return {
      title: "ChatApp - แพลตฟอร์มแชทยุคใหม่",
      description:
        "แชทแบบเรียลไทม์ แชร์ไฟล์ วิดีโอคอล และทำงานร่วมกันได้อย่างราบรื่น ทุกที่ทุกเวลา",
      keywords: [
        "แชท",
        "chat",
        "team collaboration",
        "video call",
        "file sharing",
      ],
      openGraph: {
        title: "ChatApp - แพลตฟอร์มแชทยุคใหม่",
        description:
          "แชทแบบเรียลไทม์ แชร์ไฟล์ วิดีโอคอล และทำงานร่วมกันได้อย่างราบรื่น ทุกที่ทุกเวลา",
        type: "website",
      },
    };
  }
}

/**
 * Factory for creating LandingPresenter instances
 */
export class LandingPresenterFactory {
  static async create(): Promise<LandingPresenter> {
    return new LandingPresenter();
  }
}
