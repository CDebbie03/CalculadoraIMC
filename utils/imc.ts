import { IMCCategory, IMCResultModel } from "../models/imc";

export const calculateIMC = (weightKg: number, heightM: number): number => {
  if (heightM <= 0) return 0;
  return weightKg / (heightM * heightM);
};

export const classifyIMC = (imc: number): IMCCategory => {
  if (imc < 18.5) return "Bajo peso";
  if (imc >= 18.5 && imc <= 24.9) return "Peso normal";
  if (imc >= 25 && imc <= 29.9) return "Sobrepeso";
  return "Obesidad";
};

export const buildIMCResult = (weightKg: number, heightM: number): IMCResultModel => {
  const imcValue = calculateIMC(weightKg, heightM);
  const rounded = Number(imcValue.toFixed(2));
  return { imc: rounded, category: classifyIMC(rounded) };
};
