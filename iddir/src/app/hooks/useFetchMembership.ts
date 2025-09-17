import { useState, useEffect } from "react";
import { fetchMembership } from "../utils/fetchMembership";

interface Membership {
  membership_id: number;
  user: number;
  inviter: number | null;
  inviter_name: string | null;
  iddir: number;
  role: string;
  email: string;
  status: string;
  created_at: string;
}



const useFetchMemberships = () => {
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchMembership();
        setMemberships(data as Membership[]);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { memberships, loading, error };
};

export default useFetchMemberships;
