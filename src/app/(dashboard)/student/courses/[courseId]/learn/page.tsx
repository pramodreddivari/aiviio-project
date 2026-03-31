import ClientPage from "./ClientPage";

export async function generateStaticParams() {
    return [
        { courseId: "genai" },
        { courseId: "copilot" },
        { courseId: "1-1" },
    ];
}

export default function Page() {
    return <ClientPage />;
}
