import { useState, useEffect } from "react";
import { fetchPayments } from "../utils/fetchPayments";

interface Payment {
  member: string;
  iddir: string;
  amount: string;

}

const useFetchPayments = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchPayments();
        setPayments(data?.payments || []);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { payments, loading, error };
};

export default useFetchPayments;
