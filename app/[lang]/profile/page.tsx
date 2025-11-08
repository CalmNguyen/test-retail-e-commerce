import { ParamsLanguage } from "@/app/model/base.model";
import ClientProfile from "./clientProfile";

export default async function ProfilePage({ params }: { params: ParamsLanguage }) {
    const { lang } = await params;
    return (
        <ClientProfile lang={lang} />
    )
}