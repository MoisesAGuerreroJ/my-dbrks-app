import './App.css';

function App() {
  const sidebarItems = [
    { name: 'Workspace' },
    { name: 'Repos' },
    { name: 'Data' },
    { name: 'Compute' },
    { name: 'Jobs' },
    { name: 'Marketplace' },
  ];

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">WebApp</h1>
        </div>
        <nav>
          <ul>
            {sidebarItems.map((item) => (
              <li key={item.name} className="mb-4">
                <a href="#" className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700">
                  <span className="ml-3">{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h2 className="text-3xl font-semibold">Main Content Area</h2>
        <p className="mt-4">Notebooks and other content will be displayed here.</p>
        <div className="mt-8 p-4 border-2 border-dashed border-gray-700 rounded-lg h-96">
          {/* Placeholder for notebook interface */}
        </div>
      </main>
    </div>
  );
}

export default App;
