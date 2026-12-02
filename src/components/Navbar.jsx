
function Navbar() {
    return (
      <nav className="w-full h-16 border-b border-gray-200 bg-surface flex items-center px-6">
        <div className="flex items-center gap-3">
          <img
            src="/icons.png"
            alt="Logo"
            className="w-18 h-14"
          />
  
          <h1 className="text-2xl font-semibold text-gray-900">
            Zuppy
          </h1>
        </div>
      </nav>
    );
  }
  
  export default Navbar;
  