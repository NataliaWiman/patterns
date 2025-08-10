export type Yarn = {
  name: string;
  composition: string[];
  brand: string;
  link: string;
  image: string;
  weight:
    | 'Lace'
    | 'Super Fine'
    | 'Fine'
    | 'Light'
    | 'Medium'
    | 'Bulky'
    | 'Super Bulky';
  hookSize: string;
  needlesSize: string;
};

export type Pattern = {
  id: string;
  type: 'knitting' | 'crochet';
  source: string;
  title: string;
  content: string;
  category: string;
  labels: string[];
  imageUrl: string[];
  pdfUrl: string;
  link: string;
  yarnWeight: string;
  language: 'en' | 'sv' | 'ru' | 'other';
  createdAt: number;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  parentCategory: string | null;
  createdAt: number;
};
