import { useEffect, useState } from "react";
import { api } from "../../services/api";

interface DashboardStats {
  totalUsers: number;
  totalSwaps: number;
  reportedSwaps: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.getDashboardStats();
        setStats(response);
      } catch (error) {
        console.error("Admin fetch error:", error);
      }
    };

    fetchStats();
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Total Users: {stats.totalUsers}</p>
      <p>Total Swaps: {stats.totalSwaps}</p>
      <p>Reported Swaps: {stats.reportedSwaps}</p>
    </div>
  );
};

export default AdminDashboard;