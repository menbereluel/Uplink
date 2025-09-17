import { useState, useEffect } from "react";
import { fetchUsers } from "../utils/fetchUsers";
interface User {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  phone_number: string | null;
  profile_image: string | null;
  created_at: string;
}



const useFetchUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchUsers();
        setUsers(data as User[]);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { users, loading, error };
};

export default useFetchUsers;
