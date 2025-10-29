import React from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { DEFAULT_PROPERTIES } from "../constants";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-8">
      <h1 className="text-3xl font-bold text-center mb-10">Featured Listings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {DEFAULT_PROPERTIES.map((property, index) => (
          <Card
            key={index}
            image={property.image}
            title={property.title}
            location={property.location}
            price={property.price}
          />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button
          label="View More Listings"
          variant="primary"
          onClick={() => alert("Navigating to more listings...")}
        />
      </div>
    </main>
  );
}
