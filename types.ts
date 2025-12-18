
export type Category = 'All' | 'Productivity' | 'Developer Tools' | 'Design' | 'AI & Machine Learning' | 'Utilities' | 'Communication';

export interface Plugin {
  id: string;
  name: string;
  description: string;
  category: Category;
  rating: number;
  reviews: string;
  downloads: string;
  icon: string;
  iconBgColor?: string;
  imageUrl?: string;
  isFeatured?: boolean;
}

export type ViewMode = 'grid' | 'list';
