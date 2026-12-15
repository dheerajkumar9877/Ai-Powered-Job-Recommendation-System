import { useState } from "react";

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  return { jobs, setJobs, loading, setLoading };
}

export default useJobs;
