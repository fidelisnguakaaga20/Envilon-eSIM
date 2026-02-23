import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "../../layouts/Container";
import { Title } from "../../components/ui/text";
import {
  fetchCountries,
  fetchPackagesByCountry,
  type Plan,
} from "../../hooks/destination";

const Destinations: React.FC = () => {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);

  // 🔹 Load country list → match slug → get country_code
  useEffect(() => {
    async function loadCountry() {
      try {
        const countries = await fetchCountries();

        const match = countries.find(
          (c: any) =>
            c.country_name?.toLowerCase().replace(/\s+/g, "-") === slug
        );

        if (match) {
          setCountryCode(match.country_code);
        }
      } catch (err) {
        console.error("Failed to fetch countries", err);
      }
    }

    loadCountry();
  }, [slug]);

  // 🔹 Load packages when country_code available
  useEffect(() => {
    if (!countryCode) return;

    async function loadPlans() {
      try {
        const data = await fetchPackagesByCountry(countryCode);

        const formatted: Plan[] = data?.data?.map((p: any) => ({
          id: p.package_id,
          data: `${p.data_volume}GB`,
          price: Number(p.price),
          validity: `${p.validity_days} Days`,
        }));

        setPlans(formatted || []);
      } catch (err) {
        console.error("Failed to fetch plans", err);
      } finally {
        setLoading(false);
      }
    }

    loadPlans();
  }, [countryCode]);

  if (loading) {
    return (
      <Container className="py-20 text-center">
        <Title>Loading plans...</Title>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <Title className="mb-6">Available Plans</Title>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="p-4 border rounded-lg hover:border-orange-500 transition"
          >
            <div className="font-bold">{plan.data}</div>
            <div className="text-sm text-gray-500">{plan.validity}</div>
            <div className="mt-2 font-semibold">${plan.price}</div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Destinations;