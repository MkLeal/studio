
export type Professional = {
  id: string;
  name: string;
  photoUrl: string;
  documentStatus: 'verified' | 'pending' | 'rejected';
  ratingsAvg: number;
  ratingsCount: number;
  corem?: string;
  skills: string[];
  yearsExperience: number;
  availability: string[];
  hourlyRate: number;
  serviceRadiusKm: number;
  homeBaseGeoPoint: { latitude: number; longitude: number };
  matchReason?: string;
};

export type Company = {
    id: string;
    name: string;
    logoUrl: string;
    verified: boolean;
};

export type Job = {
  id: string;
  company: Company;
  title: string;
  description: string;
  requirements: string[];
  specialty: string[];
  schedule: string[];
  pay: {
      type: 'hourly' | 'shift';
      amount: number;
  };
  location: {
    address: string;
    geoPoint: { latitude: number; longitude: number };
  };
  status: 'open' | 'in_progress' | 'closed';
  createdAt: Date;
};
