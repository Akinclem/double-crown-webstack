import { redirect } from "next/navigation";

export default async function ReferencePortalRedirectPage({
    params,
}: {
    params: Promise<{ token: string }>;
}) {
    const { token } = await params;
    redirect(`/references/${encodeURIComponent(token)}`);
}
