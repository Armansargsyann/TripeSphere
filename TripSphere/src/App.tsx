

function App() {
  return (

    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      
      {/* Մեծ, թավ, գունավոր վերնագիր */}
      <h1 className="text-5xl font-extrabold text-cyan-400">
        Ողջույն, Tailwind!
      </h1>
      
      {/* Տեղեկատվական տեքստ */}
      <p className="mt-3 text-lg text-gray-300">
        Եթե սա տեսնում ես, ուրեմն Tailwind CSS-ն աշխատում է։
      </p>

      {/* Ստիլիզացված կոճակ՝ hover էֆեկտով */}
      <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
        Սա աշխատող կոճակ է
      </button>
      
    </div>
  );
}

export default App;