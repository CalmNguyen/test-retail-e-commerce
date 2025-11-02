import { Locale } from "@/app/lib/i18n";
import { Lang } from "@/app/lib/meta-i18n";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const revalidate = 86400;

// ✅ Metadata: bản bạn đưa + bản Việt tương đương
const meta: Record<Locale, Metadata> = {
  en: {
    title: "Contact Us | TTS For Free",
    description:
      "Have questions or feedback about TTS For Free? Contact us via email or donate to support the project.",
    openGraph: {
      title: "Contact Us | TTS For Free",
      description:
        "Get in touch with TTS For Free for support, inquiries, or collaboration opportunities.",
      url: "https://ttsforfree.com/en/contact/",
      siteName: "TTS For Free",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact Us | TTS For Free",
      description:
        "Reach out to TTS For Free with your questions, feedback, or donation inquiries.",
    },
  },
  vi: {
    title: "Liên Hệ | TTS For Free",
    description:
      "Bạn có câu hỏi hoặc góp ý về TTS For Free? Liên hệ qua email hoặc ủng hộ dự án để chúng tôi phát triển tốt hơn.",
    openGraph: {
      title: "Liên Hệ | TTS For Free",
      description:
        "Liên hệ với TTS For Free để được hỗ trợ, trao đổi hoặc hợp tác.",
      url: "https://ttsforfree.com/vi/contact/",
      siteName: "TTS For Free",
      locale: "vi_VN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Liên Hệ | TTS For Free",
      description:
        "Gửi câu hỏi, góp ý hoặc yêu cầu ủng hộ tới TTS For Free.",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return meta[lang];
}

// ✅ Nội dung song ngữ
const content : Record<Lang, { heading: string; body: string[] }> =  {
  en: {
    heading: "Contact Us",
    body: [
      `If you have any questions, concerns, or requests regarding our <a href="/en/privacy/" class="text-blue-600 underline hover:text-blue-800">Privacy Policy</a> or the way we handle your personal information, please feel free to reach out to us.`,
      `<strong>Email:</strong> <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>`,
      `<strong>Donate (MB Bank):</strong> 2803200100436 – Nguyễn Trọng Thái`,
      `<strong>PayPal:</strong> <a href="mailto:itngheoreviewtruyen@gmail.com" class="text-blue-600 underline hover:text-blue-800">itngheoreviewtruyen@gmail.com</a>`,
      `We appreciate your interest in <strong>TTS For Free</strong> and will do our best to respond to your inquiry as quickly as possible.`,
    ],
  },
  vi: {
    heading: "Liên Hệ",
    body: [
      `Nếu bạn có bất kỳ thắc mắc, yêu cầu hoặc góp ý về <a href="/vi/privacy/" class="text-blue-600 underline hover:text-blue-800">Chính Sách Quyền Riêng Tư</a> hoặc cách chúng tôi xử lý thông tin cá nhân, hãy liên hệ ngay.`,
      `<strong>Email:</strong> <a href="mailto:thai00436@gmail.com" class="text-blue-600 underline hover:text-blue-800">thai00436@gmail.com</a>`,
      `<strong>Ủng hộ (MB Bank):</strong> 2803200100436 – Nguyễn Trọng Thái`,
      `<strong>PayPal:</strong> <a href="mailto:itngheoreviewtruyen@gmail.com" class="text-blue-600 underline hover:text-blue-800">itngheoreviewtruyen@gmail.com</a>`,
      `Chúng tôi luôn trân trọng sự quan tâm của bạn đối với <strong>TTS For Free</strong> và sẽ phản hồi sớm nhất có thể.`,
    ],
  },
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { heading, body } = content[lang];

  return (
    <main className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">{heading}</h1>

      <div className="space-y-4">
        {body.map((html, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </div>
    </main>
  );
}
