export default function Home() {
  // Contoh data statis untuk karya yang di-upload
  const projects = [
    { id: 1, title: "LineageOS 23.2 Unofficial", category: "Custom ROM", author: "benkz", downloads: 1240 },
    { id: 2, title: "TOM Kernel - Performance", category: "Kernel", author: "StrongReasons", downloads: 850 },
    { id: 3, title: "Material You Glass Theme", category: "Theme", author: "eunjix", downloads: 320 },
  ];

  return (
    <main className="min-h-screen p-8 bg-gray-50 text-gray-900">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-blue-600">OpenStore</h1>
        <p className="text-gray-500 mt-2">Temukan dan bagikan modifikasi terbaikmu.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              {item.category}
            </span>
            <h2 className="text-xl font-bold mt-3">{item.title}</h2>
            <p className="text-sm text-gray-500 mt-1">Oleh: {item.author}</p>
            
            <div className="mt-6 flex justify-between items-center">
              <span className="text-sm text-gray-500">⬇ {item.downloads} kali</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
