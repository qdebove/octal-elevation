const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <div className="text-lg font-bold">Logo</div>
          <ul className="flex space-x-4">
            <li>
              <a href="#" className="hover:text-gray-700">
                Hame
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Servties
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Reourts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Stull
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Resource
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Reoht
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Ard
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <header
        className="relative bg-gray-200 inset-0 bg-cover bg-no-repeat bg-center h-auto"
        style={{ backgroundImage: "url(/home_background.webp" }}
      >
        {/* <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/home_background.webp" }}
        ></div> */}
        <div className="relative container mx-auto px-4 py-16 flex justify-center items-center">
          <div className="text-center text-white">
            <div className="text-5xl font-bold mb-4">Holistic Education</div>
            <p className="text-lg mb-8">
              Your tagline or introduction goes here
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Hollisitic Education</h2>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              nec odio. Praesent libero. Sed cursus ante dapibus diam.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Personalized Guidance</h2>
            <p className="text-gray-700">
              Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis
              sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper
              porta.
            </p>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-2xl font-bold mb-2">Icon 1</div>
            <p className="text-gray-700">Description for icon 1.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-2xl font-bold mb-2">Icon 2</div>
            <p className="text-gray-700">Description for icon 2.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-2xl font-bold mb-2">Icon 3</div>
            <p className="text-gray-700">Description for icon 3.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-2xl font-bold mb-2">Icon 4</div>
            <p className="text-gray-700">Description for icon 4.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
