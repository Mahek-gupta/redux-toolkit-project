import React from 'react';
import Sidebar from '../../components/layout/Sidebar';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const VendorDashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Welcome back, Vendor!</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-sm border-l-4 border-blue-500">
            <CardHeader><CardTitle className="text-sm font-medium">Total Revenue</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">$12,850</p></CardContent>
          </Card>
          
          <Card className="shadow-sm border-l-4 border-green-500">
            <CardHeader><CardTitle className="text-sm font-medium">New Orders</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">+24</p></CardContent>
          </Card>

          <Card className="shadow-sm border-l-4 border-orange-500">
            <CardHeader><CardTitle className="text-sm font-medium">Pending Stock</CardTitle></CardHeader>
            <CardContent><p className="text-2xl font-bold">5 Items</p></CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default VendorDashboard;