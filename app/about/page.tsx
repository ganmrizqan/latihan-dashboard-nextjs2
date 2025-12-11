export default function AboutPage() {
    return (
        <section className="space-y-4">
            <h1 className="text-3xl font-bold text-gray-900">About</h1>
            <p className="text-gray-700">
                Ini halaman <span className="font-semibold">About</span>.
            </p>
            <p className="text-gray-600">
                Kamu bisa jelasn tentang aplikasi dashboard ini di halaman About.
            </p>
            <div className="mt-4">
                <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                    <li>Dibangun dengan Next.js dan Tailwind CSS.</li>
                    <li>Menggunakan layout sidebar untuk navigasi.</li>
                    <li>Client-side navigation untuk pengalaman pengguna yang lancar.</li>
                </ul>
            </div>
        </section>
    );
}