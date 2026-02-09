export type IMCCategory = "Bajo peso" | "Peso normal" | "Sobrepeso" | "Obesidad";

export interface IMCResultModel {
  imc: number;          
  category: IMCCategory; 
}
