import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AppWireframe() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Creator Investment Platform</h1>

      {/* Login Page */}
      <Card className="mb-8">
        <CardContent>
          <h2 className="text-xl font-semibold mb-4">Login / Signup</h2>
          <Input placeholder="Email" className="mb-2" />
          <Input placeholder="Password" type="password" className="mb-4" />
          <Button className="w-full">Login</Button>
          <div className="flex justify-between mt-4">
            <Button variant="outline">Sign up as Fan</Button>
            <Button variant="outline">Sign up as Creator</Button>
          </div>
        </CardContent>
      </Card>

      {/* Creator Profile Setup */}
      <Card className="mb-8">
        <CardContent>
          <h2 className="text-xl font-semibold mb-4">Creator Profile Setup</h2>
          <Input placeholder="Creator Name" className="mb-2" />
          <Input placeholder="Short Bio" className="mb-2" />
          <Input placeholder="Upload Sample Content (link)" className="mb-4" />
          <Button className="w-full">Create Profile</Button>
        </CardContent>
      </Card>

      {/* Fan Feed */}
      <Card className="mb-8">
        <CardContent>
          <h2 className="text-xl font-semibold mb-4">Creator Discovery Feed</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((id) => (
              <Card key={id} className="p-4 bg-white shadow-md">
                <h3 className="font-bold">Creator {id}</h3>
                <p className="text-sm text-gray-600 mb-2">Upcoming music artist with growing fanbase.</p>
                <Button>Invest Tokens</Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dashboard */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold mb-4">Fan Dashboard</h2>
          <div className="mb-4">
            <p className="font-medium">Your Investments</p>
            <ul className="list-disc ml-6 text-gray-700">
              <li>Creator 1: +$50 revenue share</li>
              <li>Creator 2: +$120 revenue share</li>
            </ul>
          </div>
          <p className="font-medium">Total Balance: $170</p>
        </CardContent>
      </Card>
    </div>
  );
}
