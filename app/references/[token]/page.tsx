import type { Metadata } from "next";
import ReferenceForm from "./ReferenceForm";

export const metadata: Metadata = {
    title: "Employment Reference Form — Double Crown Healthcare",
    description: "Complete an employment reference for a Double Crown Healthcare applicant.",
};

export default async function ReferenceTokenPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params;
    return <ReferenceForm initialToken={token} />;
}
