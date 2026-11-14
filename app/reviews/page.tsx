import type { Metadata } from "next";
import ReviewsClient from "./ReviewsClient";

export const metadata: Metadata = {
    title: "Client and Family Feedback",
    description:
        "Read about our approach to feedback and share your experience with Double Crown Healthcare. Your feedback helps us improve our service.",
    alternates: {
        canonical: "/reviews",
    },
    openGraph: {
        title: "Client and Family Feedback | Double Crown Healthcare",
        description:
            "We value honest feedback from the people we support, their relatives and professional partners.",
    },
};

export default function ReviewsPage() {
    return <ReviewsClient />;
}
