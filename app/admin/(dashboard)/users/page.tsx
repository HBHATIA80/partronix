"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, CheckCircle, XCircle, Store, User } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    setUsers(data);
    setLoading(false);
  };

  const handleVerify = async (id: string, status: string) => {
    await fetch(`/api/admin/users/${id}/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchUsers();
  };

  const filteredUsers = (type: string, status: string) =>
    users.filter((u) => (type === "all" || u.userType === type) && (status === "all" || u.status === status));

  if (loading) return <div className="text-center py-24">Loading users...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">User Management</h1>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Users</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="wholesale">Wholesale</TabsTrigger>
          <TabsTrigger value="retail">Retail</TabsTrigger>
        </TabsList>

        {["all", "pending", "wholesale", "retail"].map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-4">
            <div className="grid gap-4">
              {(tab === "pending" ? filteredUsers("WHOLESALE", "PENDING") :
                tab === "all" ? users :
                filteredUsers(tab.toUpperCase(), "all")).map((user, idx) => (
                <motion.div key={user.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
                  <Card>
                    <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${user.userType === "WHOLESALE" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>
                          {user.userType === "WHOLESALE" ? <Store className="h-6 w-6" /> : <User className="h-6 w-6" />}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{user.fullName}</h3>
                          <p className="text-sm text-slate-500">{user.mobile} • {user.email}</p>
                          <div className="flex gap-2 mt-1">
                            <Badge variant={user.userType === "WHOLESALE" ? "default" : "secondary"}>{user.userType}</Badge>
                            <Badge variant={user.status === "APPROVED" ? "success" : user.status === "PENDING" ? "warning" : "destructive"}>{user.status}</Badge>
                          </div>
                          {user.shopName && <p className="text-xs text-slate-500 mt-1">Shop: {user.shopName}</p>}
                        </div>
                      </div>

                      {user.status === "PENDING" && user.userType === "WHOLESALE" && (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleVerify(user.id, "APPROVED")}>
                            <CheckCircle className="h-4 w-4 mr-1" /> Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleVerify(user.id, "REJECTED")}>
                            <XCircle className="h-4 w-4 mr-1" /> Reject
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
