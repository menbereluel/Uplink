import { useState, useEffect } from "react";
import { fetchIddirs } from "../utils/fetchIddirs";

interface Iddir {
  iddir_id: number;
  iddir_name: string;
  account_number: string;
  address: string;
  latitude: number;
  longitude: number;
  description: string;
  rule_text: string;
  is_approved: boolean;
  approved_by: number[];
  approvers: any[];
}



const useFetchIddirs = () => {
  const [iddirs, setIddirs] = useState<Iddir[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchIddirs();
        setIddirs(data as Iddir[]);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { iddirs, loading, error };
};

export default useFetchIddirs;
