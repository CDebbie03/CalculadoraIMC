import React from "react";
import { IMCProvider } from "./context/IMCContext";
import { HomeScreen } from "./screens/HomeScreen";

export default function App() {
  return (
    <IMCProvider>
      <HomeScreen />
    </IMCProvider>
  );
}
