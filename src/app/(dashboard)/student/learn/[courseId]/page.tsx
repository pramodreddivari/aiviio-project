import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return [
        { courseId: "genai" },
        { courseId: "copilot" },
        { courseId: "1-1" },
    ];
}

export default async function Page(props: { params: Promise<{ courseId: string }> }) {
    const params = await props.params;
    return <ClientPage params={params} />;
}
