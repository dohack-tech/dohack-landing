export interface JobPosition {
  id: string;
  label: string;
  name: string;
  location: string;
  remote: boolean;
  slug: string;
  content: string;
  priority: number;
  benefits: {
    id: string;
    description: string;
  }[];
}
