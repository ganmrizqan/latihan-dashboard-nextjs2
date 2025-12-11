export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold text-gray-900">Home</h1>
      <p className="text-gray-700">
        Welcome to the Dashboard App! <span className="font-semibold">Home</span>.
      </p>
      <p className="text-gray-600">
        Coba klik menu <span className="font-semibold">Content</span> atau {" "}
        <span className="font-semibold">About</span> pada sidebar. 
        Halaman akan berpindah tanpa reload penuh, karena
        menggunakan client-side navigation dari Next.js.
      </p>
    </section>
  );
}