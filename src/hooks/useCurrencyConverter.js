import { useState, useEffect, useCallback, useRef } from "react";

const API_BASE = "https://api.exchangerate-api.com/v4/latest";

export function useCurrencyConverter() {
  const [rates, setRates] = useState({});
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // useRef to cache fetched base rates so we don't refetch unnecessarily
  const cacheRef = useRef({});

  const fetchRates = useCallback(async (base = "USD") => {
    if (cacheRef.current[base]) {
      setRates(cacheRef.current[base].rates);
      setLastUpdated(cacheRef.current[base].time);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/${base}`);
      if (!res.ok) throw new Error("Failed to fetch exchange rates.");
      const data = await res.json();

      cacheRef.current[base] = { rates: data.rates, time: new Date().toLocaleString() };
      setRates(data.rates);
      setCurrencies(Object.keys(data.rates));
      setLastUpdated(new Date().toLocaleString());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates("USD");
  }, [fetchRates]);

  const convert = useCallback(
    (amount, from, to) => {
      if (!rates[from] || !rates[to]) return null;
      // Convert via USD as base
      const inUSD = amount / rates[from];
      return (inUSD * rates[to]).toFixed(4);
    },
    [rates]
  );

  return { rates, currencies, loading, error, lastUpdated, fetchRates, convert };
}