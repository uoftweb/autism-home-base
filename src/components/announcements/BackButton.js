import { useRouter } from "next/navigation";
import "./announcements.css";

export default function BackButton() {
    const router = useRouter();

    return (
        <button onClick={() => router.back()} className="back-button">
            {'< back'}
        </button >
    );
}