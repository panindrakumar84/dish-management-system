import { useDishes } from "./hooks/useDishes";
import { DishCard } from "./components/DishCard";

function App() {
  const { dishes, loading, error, togglePublish } = useDishes();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-[#FF5A27] border-t-transparent rounded-full animate-spin" />
          <p className="text-lg text-gray-600 font-medium">Loading dishes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f0]">
        <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      {/* Nosh-style Header */}
      <header className="bg-black text-white py-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-2">
            <h1 className="text-4xl font-bold tracking-tight">
              <span className="text-[#FF5A27]">NOSH</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Dish Management</h2>
          <p className="text-gray-600 mt-2 text-lg">
            Toggle publish status in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onToggle={togglePublish} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
