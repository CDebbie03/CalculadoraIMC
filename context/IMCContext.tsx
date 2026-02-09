import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { IMCResultModel } from "../models/imc";
import { buildIMCResult } from "../utils/imc";

type IMCContextType = {
  weightKg: number;
  heightM: number;
  result: IMCResultModel;

  increaseWeight: () => void;
  decreaseWeight: () => void;

  increaseHeight: () => void; // +1cm
  decreaseHeight: () => void; // -1cm

  setWeightKg: (value: number) => void;
  setHeightM: (value: number) => void;
};

const IMCContext = createContext<IMCContextType | undefined>(undefined);

export const IMCProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [weightKg, setWeightKgState] = useState<number>(70);
  const [heightM, setHeightMState] = useState<number>(1.70);

  const [result, setResult] = useState<IMCResultModel>(() => buildIMCResult(70, 1.7));

  useEffect(() => {
    setResult(buildIMCResult(weightKg, heightM));
  }, [weightKg, heightM]);

  // Acciones de botones
  const increaseWeight = () => setWeightKgState((prev) => prev + 1);
  const decreaseWeight = () => setWeightKgState((prev) => Math.max(0, prev - 1));

  
  const increaseHeight = () => setHeightMState((prev) => Number((prev + 0.01).toFixed(2)));
  const decreaseHeight = () =>
    setHeightMState((prev) => Number(Math.max(0.5, prev - 0.01).toFixed(2)));

  // setters seguros 
  const setWeightKg = (value: number) => setWeightKgState(Number.isFinite(value) ? value : 0);
  const setHeightM = (value: number) => setHeightMState(Number.isFinite(value) ? value : 0);

  const value = useMemo(
    () => ({
      weightKg,
      heightM,
      result,
      increaseWeight,
      decreaseWeight,
      increaseHeight,
      decreaseHeight,
      setWeightKg,
      setHeightM,
    }),
    [weightKg, heightM, result]
  );

  return <IMCContext.Provider value={value}>{children}</IMCContext.Provider>;
};

export const useIMC = (): IMCContextType => {
  const ctx = useContext(IMCContext);
  if (!ctx) throw new Error("useIMC debe usarse dentro de <IMCProvider>.");
  return ctx;
};
