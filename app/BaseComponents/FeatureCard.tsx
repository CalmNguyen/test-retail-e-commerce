
interface FeatureCardProps {
    title: string;
    description: string;
}
export default
    function FeatureCard({ title, description }: FeatureCardProps) {
    return (
        <article className="p-8 rounded-2xl border border-stone-400/10 bg-stone-200 text-stone-950">
            <h3 className="mb-4 text-xl font-[510]">{title}</h3>
            <p className="text-base text-stone-600">{description}</p>
        </article>
    );
}
