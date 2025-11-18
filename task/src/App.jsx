import { useEffect, useState } from "react";
import useFetch from "./hooks/useFetch";
import Pagination from "./Components/Pagination";
import Cards from "./Components/Cards";

function App() {
  const { companies, loading, error, fetchData } = useFetch();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    fetchData();
  }, []);

  // reset after filter changed
  useEffect(() => {
    setCurrentPage(1);
  }, [search, location, industry, sortOrder]);

  // filter
  let filtered = companies.filter((c) => {
    const txt = search.toLowerCase();

    const matchSearch =
      c.name.toLowerCase().includes(txt) ||
      c.description.toLowerCase().includes(txt);

    const matchLocation = location ? c.location === location : true;
    const matchIndustry = industry ? c.industry === industry : true;

    return matchSearch && matchLocation && matchIndustry;
  });

  console.log("filter data", filtered);
  // sort
  if (sortOrder === "asc")
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortOrder === "desc")
    filtered.sort((a, b) => b.name.localeCompare(a.name));

  // pagination
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentCompanies = filtered.slice(firstIndex, lastIndex);

  console.log("current Page", currentPage);
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-6">
        Company Directory
      </h1>

      {/* filter*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {/* search bar */}
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded w-full"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Bengaluru">Bengaluru</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>

        <select
          className="border px-3 py-2 rounded w-full"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
          <option value="">All Industries</option>
          <option value="Software">Software</option>
          <option value="Finance">Finance</option>
          <option value="Healthcare">Healthcare</option>
        </select>

        {/* sorting */}
        <select
          className="border px-3 py-2 rounded w-full"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort by Name</option>
          <option value="asc">A to Z</option>
          <option value="desc">Z to A</option>
        </select>
      </div>

      <button
        onClick={() => {
          setSearch("");
          setLocation("");
          setIndustry("");
          setSortOrder("");
          setCurrentPage(1);
        }}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded mb-6"
      >
        Clear Filters
      </button>

      {/* errors */}
      {loading && <p className="text-center text-gray-600">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* cards  */}
      {!loading && <Cards companies={currentCompanies} />}

      {!loading && currentCompanies.length === 0 && (
        <p className="text-center mt-4 text-gray-600">No companies found.</p>
      )}

      {/* pagination */}
      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalItems={filtered.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

export default App;
