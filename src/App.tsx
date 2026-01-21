import React from "react";
import { Button } from "./lib/Button";
import { Card } from "./lib/Card";
import { Input } from "./lib/Input";
import { Grid } from "./lib/Grid";
import { Layout } from "./lib/Layout";
import Dashboard from "./demo/Dashboard";
import "./App.css";

export default function App() {
  return (
    <Layout>
      <div className="app-container">
        <h1 className="app-title">Admin UI Kit — Demo</h1>
        <Card>
          <h3>Quick actions</h3>
          <div className="actions-container">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </Card>

        <Grid columns={3} className="app-grid">
          <Card>
            <h4>Form</h4>
            <Input label="Name" placeholder="Type name" />
            <Input label="Email" placeholder="you@example.com" />
            <Button className="form-submit">Submit</Button>
          </Card>

          <Card>
            <h4>Statistics</h4>
            <p>Users: 1245</p>
            <p>Active: 312</p>
          </Card>

          <Card>
            <h4>Notes</h4>
            <p>Responsive grid and components.</p>
          </Card>
        </Grid>

        <Dashboard />
      </div>
    </Layout>
  );
}
