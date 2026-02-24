import { useAuth } from "@/context/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Repeat,
  ArrowDownToLine,
  CheckCircle2,
  Clock,
  Plus,
  Inbox,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

interface DashboardStats {
  totalSwaps: number;
  accepted: number;
  completed: number;
  pending: number;
}

interface User {
  _id: string;
  name: string;
  email: string;
}

const AnimatedCounter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.ceil(target / 30));

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

const Dashboard = () => {
  const { user } = useAuth();

  useEffect(() => {
  console.log("Dashboard User Object:", user);
  console.log("Dashboard User Role:", user?.role);
}, [user]);

  const [stats, setStats] = useState<DashboardStats>({
    totalSwaps: 0,
    accepted: 0,
    completed: 0,
    pending: 0,
  });

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch dashboard stats
        const statsData = await api.getDashboardStats();

        // Fetch all users
        const usersData = await api.getUsers();

        setStats({
          totalSwaps: statsData.totalSwaps || 0,
          accepted: statsData.accepted || 0,
          completed: statsData.completed || 0,
          pending: statsData.pending || 0,
        });

        // Remove logged-in user
        const filteredUsers = usersData.filter(
          (u: User) => u._id !== user?._id
        );

        setUsers(filteredUsers);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const statsData = [
    { icon: Repeat, label: "Total Swaps", value: stats.totalSwaps },
    { icon: CheckCircle2, label: "Accepted", value: stats.accepted },
    { icon: ArrowDownToLine, label: "Completed", value: stats.completed },
    { icon: Clock, label: "Pending", value: stats.pending },
  ];

  const actions = [
    { icon: Plus, label: "Create Swap", to: "/swaps/create" },
    { icon: Inbox, label: "View Received", to: "/swaps/received" },
    { icon: Send, label: "View Sent", to: "/swaps/sent" },
  ];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-3xl md:text-4xl font-bold mb-8"
      >
        Welcome back, {user?.name || "Friend"} 👋
      </motion.h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statsData.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="rounded-2xl hover-lift">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-muted">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-heading font-bold">
                    <AnimatedCounter target={stat.value} />
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="font-heading text-xl font-semibold mb-4">
        Quick Actions
      </h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {actions.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
          >
            <Link to={action.to}>
              <Card className="rounded-2xl hover-lift cursor-pointer">
                <CardContent className="p-6 flex items-center gap-3">
                  <action.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{action.label}</span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Explore Users */}
      <h2 className="font-heading text-xl font-semibold mb-4">
        Explore Users
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((u) => (
          <Card key={u._id} className="rounded-2xl hover-lift">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg">{u.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {u.email}
              </p>

              <Link to={`/users/${u._id}`}>
                <button className="bg-primary text-white px-4 py-2 rounded-xl">
                  View Profile
                </button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;