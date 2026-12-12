import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
            <h1 className="text-6xl font-bold text-(--ink) mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-(--muted) mb-4">Page Not Found</h2>
            <p className="text-(--muted) mb-8">Oops! The page you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className="px-4 py-2 bg-(--accent) text-(--on-accent) rounded transition-colors">
                Go back
            </Link>
        </div>
    )
}