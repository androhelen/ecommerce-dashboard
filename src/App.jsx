import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Center Container */}
      <div className="max-w-6xl mx-auto px-6">
        <Header />
        <ProductList />
        <Footer />
      </div>

    </div>
  );
}

export default App;
