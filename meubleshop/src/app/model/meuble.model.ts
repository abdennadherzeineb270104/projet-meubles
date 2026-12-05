export interface Meuble {
  id?: string;
  nom: string;
  categorie: string;
  prix: number;
  stock: number;
  image: string;
  description: string;
  disponible: boolean;
}