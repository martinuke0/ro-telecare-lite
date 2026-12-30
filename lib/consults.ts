export type Consult = {
  id: string;
  patient: string;
  specialty: string;
  preferredTime: string;
  status: 'requested' | 'confirmed' | 'done';
  location: string;
};

export const consults: Consult[] = [
  { id: 'c1', patient: 'Maria D.', specialty: 'Diabet / Nutriție', preferredTime: 'Azi 16:00', status: 'requested', location: 'Rural Vaslui' },
  { id: 'c2', patient: 'Ion P.', specialty: 'Cardiologie', preferredTime: 'Mâine dimineață', status: 'confirmed', location: 'Mehedinți' },
];
