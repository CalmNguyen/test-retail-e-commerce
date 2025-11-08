"use client";
import { useEffect, useMemo, useState } from "react";
import { BASE_URL } from "@/app/lib/api";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import DemoLinkIntegrate from "@/app/BaseComponents/DemoLinkIntegrate";
import { toast } from "react-toastify";

// -------------------------------------------------
// i18n dictionary (EN/VI)
// -------------------------------------------------
const dict = {
    en: {
        page: { titleFallback: "Your profile" },
        badge: { active: "Active", inactive: "Inactive", locked: "Locked" },
        profile: {
            title: "Profile",
            subtitle: "Your basic information",
            fullName: "Full name",
            code: "Code",
            email: "Email",
            phone: "Phone",
            gender: "Gender",
            address: "Address",
            copyName: "Copy name",
        },
        limits: {
            title: "Request limits",
            subtitle: "Applies per API call",
            maxChars: "Max characters per request",
        },
        api: {
            title: "API credentials",
            subtitle: "Use these to integrate with the TTS API",
            apiKeyLabel: "API Key (header: x-apikey)",
            tokenLabel: "Access Token (header: Authorization: Bearer)",
            copyApiKey: "Copy API key",
            reveal: "Reveal",
            hide: "Hide",
            tip: "Tip: most server-to-server calls should use the API Key. Keep both values secret.",
        },
        quotas: {
            title: "TTS quotas",
            subtitle: "Usage and limits by provider",
            none: "No quota data available.",
            provider: "Provider",
            usage: "Usage",
            usedSuffix: "% used",
            since: "Since",
        },
        quickstart: {
            title: "Quick start",
            subtitle: "Use your API key with curl",
            copyCurl: "Copy curl",
        },
        common: {
            copy: "Copy",
            copied: "Copied",
            dash: "—",
            minutesAgo: (m: number) => `${m}m ago`,
            hoursAgo: (h: number) => `${h}h ago`,
            daysAgo: (d: number) => `${d}d ago`,
        },
    },
    vi: {
        page: { titleFallback: "Hồ sơ của bạn" },
        badge: { active: "Đang hoạt động", inactive: "Ngừng hoạt động", locked: "Bị khóa" },
        profile: {
            title: "Hồ sơ",
            subtitle: "Thông tin cơ bản của bạn",
            fullName: "Họ và tên",
            code: "Mã",
            email: "Email",
            phone: "Số điện thoại",
            gender: "Giới tính",
            address: "Địa chỉ",
            copyName: "Sao chép tên",
        },
        limits: {
            title: "Giới hạn yêu cầu",
            subtitle: "Áp dụng cho mỗi lần gọi API",
            maxChars: "Số ký tự tối đa mỗi yêu cầu",
        },
        api: {
            title: "Thông tin API",
            subtitle: "Dùng các giá trị này để tích hợp TTS API",
            apiKeyLabel: "API Key (header: x-apikey)",
            tokenLabel: "Access Token (header: Authorization: Bearer)",
            copyApiKey: "Sao chép API key",
            reveal: "Hiện",
            hide: "Ẩn",
            tip: "Mẹo: gọi server-to-server nên dùng API Key. Hãy giữ kín cả hai giá trị.",
        },
        quotas: {
            title: "Hạn mức TTS",
            subtitle: "Mức sử dụng và giới hạn theo nhà cung cấp",
            none: "Chưa có dữ liệu hạn mức.",
            provider: "Nhà cung cấp",
            usage: "Sử dụng",
            usedSuffix: "% đã dùng",
            since: "Từ",
        },
        quickstart: {
            title: "Bắt đầu nhanh",
            subtitle: "Dùng API key với curl",
            copyCurl: "Sao chép lệnh curl",
        },
        common: {
            copy: "Sao chép",
            copied: "Đã sao chép",
            dash: "—",
            minutesAgo: (m: number) => `${m} phút trước`,
            hoursAgo: (h: number) => `${h} giờ trước`,
            daysAgo: (d: number) => `${d} ngày trước`,
        },
    },
} as const;

type Lang = keyof typeof dict; // 'en' | 'vi'

// -------------------------------------------------
// Types
// -------------------------------------------------
type LocalUser = {
    UserId: number;
    UserCode?: string;
    UserFullname?: string;
    UserFirstname?: string;
    UserLastname?: string;
    Gender?: string;
    Email?: string | null;
    Phone?: string | null;
    Address?: string | null;
    ProfilePictureUrl?: string | null;
    UserKey?: string | null; // API Key for integrations
    APIKey?: string | null; // API Key for integrations
    UserToken?: string | null; // JWT/Bearer token
    IsSupperAdmin?: boolean;
    UserStatus?: boolean;
    IsLocked?: boolean;
    PartnerId?: number | null;
    PartnerStatus?: boolean;
};

type QuotaItem = {
    TypeVoice: string;
    MaxCount: number;
    TextsCount: number;
    CreatedDate?: string;
};

type ConfigResponse = {
    Data?: number;
    Quatas?: QuotaItem[];
    Id?: number;
    Message?: string | null;
};

// -------------------------------------------------
// Helpers (localized)
// -------------------------------------------------
const formatNumber = (n?: number | null, dash = "—") =>
    typeof n === "number" && !Number.isNaN(n) ? n.toLocaleString() : dash;

const percent = (used: number, max: number) => {
    if (!max || max <= 0) return 0;
    const p = Math.min(100, Math.max(0, (used / max) * 100));
    return Math.round(p);
};

const mask = (value?: string | null, visible = false, dash = "—") => {
    if (!value) return dash;
    if (visible) return value;
    if (value.length <= 8) return "••••";
    return `${value.slice(0, 4)}••••••••${value.slice(-4)}`;
};

const timeAgoLocalized = (iso: string | undefined, lang: Lang) => {
    if (!iso) return "";
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    const t = dict[lang].common;
    if (mins < 60) return t.minutesAgo(mins);
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return t.hoursAgo(hrs);
    const days = Math.floor(hrs / 24);
    return t.daysAgo(days);
};

// -------------------------------------------------
// UI primitives (tailwind only)
// -------------------------------------------------
function Card(props: { className?: string; children: React.ReactNode }) {
    return (
        <div
            className={`rounded-2xl border border-stone-200 bg-white/80 shadow-sm ${props.className || ""
                }`}
        >
            {props.children}
        </div>
    );
}

function SectionTitle({
    title,
    subtitle,
    right,
}: {
    title: string;
    subtitle?: string;
    right?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <h2 className="text-xl font-semibold text-stone-900">{title}</h2>
                {subtitle ? (
                    <p className="text-sm text-stone-500">{subtitle}</p>
                ) : null}
            </div>
            {right}
        </div>
    );
}

function CopyButton({
    value,
    label,
    lang = "en" as Lang,
}: {
    value?: string | null;
    label?: string;
    lang?: Lang;
}) {
    const [copied, setCopied] = useState(false);
    const tt = dict[lang].common;
    return (
        <button
            type="button"
            onClick={async () => {
                if (!value) return;
                try {
                    await navigator.clipboard.writeText(value);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1200);
                } catch { }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 text-sm hover:bg-stone-100 active:scale-[0.99]"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
            >
                <path d="M16 1H8a2 2 0 0 0-2 2v2h2V3h8v4h2V3a2 2 0 0 0-2-2ZM6 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H6Zm0 2h8v11H6V9Z" />
            </svg>
            {copied ? tt.copied : label ?? tt.copy}
        </button>
    );
}

// -------------------------------------------------
// Main component (pass lang via prop or infer from URL)
// -------------------------------------------------
export default function ProfilePage({ lang: langProp }: { lang?: Lang }) {
    // If you have routes like /vi/..., infer from pathname when no prop
    let initialLang: Lang = langProp || "en";
    if (typeof window !== "undefined" && !langProp) {
        const seg = window.location.pathname.split("/")[1];
        if (seg === "vi" || seg === "en") initialLang = seg as Lang;
    }
    const lang: Lang = initialLang;
    const t = dict[lang];

    const [user, setUser] = useState<LocalUser | null>(null);
    const [config, setConfig] = useState<ConfigResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [showApiKey, setShowApiKey] = useState(false);
    const [showToken, setShowToken] = useState(false);

    const initials = useMemo(() => {
        if (!user?.UserFullname) return "";
        const parts = user.UserFullname.trim().split(/\s+/);
        const pick = (s: string) => (s ? s[0] : "");
        if (parts.length === 1) return pick(parts[0]).toUpperCase();
        return (pick(parts[0]) + pick(parts[parts.length - 1])).toUpperCase();
    }, [user?.UserFullname]);

    const maxCharsPerRequest = config?.Data ?? undefined;
    const quotas = config?.Quatas ?? [];

    // Load user from localStorage and config from API
    useEffect(() => {
        const loadUser = () => {
            try {
                const raw = localStorage.getItem("userInfo");
                if (!raw) return null;
                const parsed: LocalUser = JSON.parse(raw);
                return parsed ?? null;
            } catch {
                return null;
            }
        };

        const load = async () => {
            try {
                setLoading(true);
                setUser(loadUser());
                const res = await secureAxiosRequestClient(
                    `${BASE_URL}/api/User/GetConfigMaxLength`
                );
                const data: ConfigResponse = (res?.data ?? res) as any;
                setConfig(data ?? null);
            } catch (e) {
                console.error(e);
                setConfig(null);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);
    const registerAPIKey = async () => {
        try {
            setLoading(true)
            var res = (await secureAxiosRequestClient(`${BASE_URL}/user/CreateAPIKey`))?.data
            if (res.ID > 0) {
                localStorage.setItem("userInfo", JSON.stringify(res.UserInfo));
                setUser(res.UserInfo)
                toast.success("Create success")
                return;
            }
            toast.error(res.Message)
        }
        catch {

        }
        finally {
            setLoading(false)
        }

    }
    return (
        <div className="mx-auto max-w-5xl px-4 py-6 md:py-10 text-stone-800">
            {/* Header */}
            <div className="mb-6 flex items-center gap-4">
                {/* Avatar */}
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                    {user?.ProfilePictureUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={user.ProfilePictureUrl}
                            alt={user.UserFullname || "Avatar"}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-stone-600">
                            {initials || "👤"}
                        </div>
                    )}
                </div>
                <div className="min-w-0">
                    <h1 className="truncate text-2xl font-bold text-stone-900">
                        {user?.UserFullname || t.page.titleFallback}
                    </h1>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-stone-600">
                        {user?.UserCode ? (
                            <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-xs text-stone-700">
                                {user.UserCode}
                            </span>
                        ) : null}
                        {user?.UserStatus !== undefined ? (
                            <span
                                className={`rounded-md px-2 py-0.5 text-xs ${user.UserStatus
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-rose-50 text-rose-700"
                                    }`}
                            >
                                {user.UserStatus ? t.badge.active : t.badge.inactive}
                            </span>
                        ) : null}
                        {user?.IsLocked ? (
                            <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs text-rose-700">
                                {t.badge.locked}
                            </span>
                        ) : null}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Left column: profile details */}
                <Card className="md:col-span-2 p-5">
                    <SectionTitle
                        title={t.profile.title}
                        subtitle={t.profile.subtitle}
                        right={<CopyButton value={user?.UserFullname || undefined} label={t.profile.copyName} lang={lang} />}
                    />

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <div className="text-xs uppercase tracking-wide text-stone-500">
                                {t.profile.fullName}
                            </div>
                            <div className="text-stone-900">{user?.UserFullname || t.common.dash}</div>
                        </div>
                        {/* <div>
              <div className="text-xs uppercase tracking-wide text-stone-500">{t.profile.code}</div>
              <div className="text-stone-900">{user?.UserCode || t.common.dash}</div>
            </div> */}
                        <div>
                            <div className="text-xs uppercase tracking-wide text-stone-500">{t.profile.email}</div>
                            <div className="text-stone-900">{user?.Email || t.common.dash}</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-wide text-stone-500">{t.profile.phone}</div>
                            <div className="text-stone-900">{user?.Phone || t.common.dash}</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-wide text-stone-500">{t.profile.gender}</div>
                            <div className="text-stone-900">{user?.Gender || t.common.dash}</div>
                        </div>
                        {/* <div>
              <div className="text-xs uppercase tracking-wide text-stone-500">{t.profile.address}</div>
              <div className="text-stone-900">{user?.Address || t.common.dash}</div>
            </div> */}
                    </div>
                </Card>

                {/* Right column: limits */}
                <Card className="p-5">
                    <SectionTitle title={t.limits.title} subtitle={t.limits.subtitle} />
                    <div className="mt-4 space-y-2">
                        <div className="text-sm text-stone-600">{t.limits.maxChars}</div>
                        <div className="text-3xl font-semibold text-stone-900">
                            {loading ? (
                                <span className="inline-block h-8 w-32 animate-pulse rounded-md bg-stone-100" />
                            ) : (
                                formatNumber(maxCharsPerRequest, t.common.dash)
                            )}
                        </div>
                    </div>
                </Card>
            </div>

            {/* API Keys */}
            <Card className="mt-6 p-5">
                <SectionTitle
                    title={t.api.title}
                    subtitle={t.api.subtitle}
                //   right={<CopyButton value={user?.UserKey || undefined} label={t.api.copyApiKey} lang={lang} />}
                />

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* API Key (UserKey) */}
                    {
                        !user?.APIKey ? (
                            <button
                                onClick={registerAPIKey}
                                rel="noopener noreferrer"
                                className="rounded-xl bg-indigo-600 px-4 py-2 text-white font-medium shadow hover:bg-indigo-700 transition"
                            >
                                🚀 Register
                            </button>
                        ) : (
                            <div>
                                <div className="mb-1 flex items-center justify-between gap-2">
                                    <span className="text-xs uppercase tracking-wide text-stone-500">
                                        {t.api.apiKeyLabel}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setShowApiKey((s) => !s)}
                                        className="text-xs text-stone-600 underline-offset-2 hover:underline"
                                    >
                                        {showApiKey ? t.api.hide : t.api.reveal}
                                    </button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="truncate rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 font-mono text-sm text-stone-800">
                                        {mask(user?.APIKey || null, showApiKey, t.common.dash)}
                                    </div>
                                    <CopyButton value={user?.APIKey || undefined} label={t.common.copy} lang={lang} />
                                </div>
                            </div>
                        )
                    }



                    {/* Access Token (JWT) */}
                    {/* <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wide text-stone-500">
                {t.api.tokenLabel}
              </span>
              <button
                type="button"
                onClick={() => setShowToken((s) => !s)}
                className="text-xs text-stone-600 underline-offset-2 hover:underline"
              >
                {showToken ? t.api.hide : t.api.reveal}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="truncate rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 font-mono text-sm text-stone-800">
                {mask(user?.UserToken || null, showToken, t.common.dash)}
              </div>
              <CopyButton value={user?.UserToken || undefined} label={t.common.copy} lang={lang} />
            </div>
          </div> */}
                </div>

                <div className="mt-3 text-xs text-stone-600">{t.api.tip}</div>
            </Card>

            {/* Quotas */}
            <Card className="mt-6 p-5">
                <SectionTitle title={t.quotas.title} subtitle={t.quotas.subtitle} />

                <div className="mt-4 grid grid-cols-1 gap-4">
                    {loading ? (
                        <div className="space-y-3">
                            <div className="h-6 w-56 animate-pulse rounded-md bg-stone-100" />
                            <div className="h-4 w-full animate-pulse rounded-md bg-stone-100" />
                        </div>
                    ) : quotas.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-stone-300 p-5 text-sm text-stone-600">
                            {t.quotas.none}
                        </div>
                    ) : (
                        quotas.map((q, idx) => {
                            const pct = percent(q.TextsCount ?? 0, q.MaxCount ?? 0);
                            return (
                                <div key={`${q.TypeVoice}-${idx}`} className="rounded-xl border border-stone-200 p-4">
                                    <div className="flex flex-wrap items-end justify-between gap-3">
                                        <div>
                                            <div className="text-sm text-stone-500">{t.quotas.provider}</div>
                                            <div className="text-base font-semibold text-stone-900">{q.TypeVoice || t.common.dash}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-stone-500">{t.quotas.usage}</div>
                                            <div className="font-mono text-base text-stone-900">
                                                {formatNumber(q.TextsCount, t.common.dash)} / {formatNumber(q.MaxCount, t.common.dash)}
                                            </div>
                                        </div>
                                    </div>

                                    {/* progress */}
                                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200">
                                        <div className="h-full rounded-full bg-stone-900 transition-[width]" style={{ width: `${pct}%` }} />
                                    </div>
                                    <div className="mt-1 text-xs text-stone-600">{pct}{t.quotas.usedSuffix}</div>

                                    {/* meta */}
                                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-stone-500">
                                        {q.CreatedDate ? (
                                            <span>
                                                {t.quotas.since} <span className="font-mono">{new Date(q.CreatedDate).toLocaleString()}</span>
                                                {" · "}
                                                {timeAgoLocalized(q.CreatedDate, lang)}
                                            </span>
                                        ) : null}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </Card>
            <div className="mt-7">
                <DemoLinkIntegrate lang={lang} />
            </div>
        </div>
    );
}
