import { useState } from "react";
import { getCompanies } from "../APIS/Fake";

function useFetch() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getCompanies();
      setCompanies(data);
      console.log(data);
    } catch (err) {
      console.log(err);
      setError("Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  return {
    companies,
    loading,
    error,
    fetchData,
  };
}

export default useFetch;
