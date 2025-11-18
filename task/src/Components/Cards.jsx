function Cards({ companies }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
      {companies.map((c) => (
        <div
          key={c.id}
          className="border p-5 rounded-xl shadow-sm bg-white hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-gray-800">{c.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{c.description}</p>

          <div className="mt-3 text-sm text-gray-700 space-y-1">
            <p>Industry: {c.industry}</p>
            <p>Location: {c.location}</p>
            <p>Employees: {c.employees}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cards;
