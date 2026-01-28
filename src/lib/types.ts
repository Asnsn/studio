import type { Timestamp } from 'firebase/firestore';

export type Ticket = {
  id: string;
  customerName: string;
  customerId: string;
  subject: string;
  description: string;
  status: 'Aberto' | 'Em Progresso' | 'Resolvido' | 'Fechado';
  priority: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  assignedTo?: string;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
};

export type Equipment = {
  id: string;
  name: string;
  type: string;
  status: 'Online' | 'Offline' | 'Manutenção';
  lastMaintenance: string;
  nextMaintenance: string;
  location: string;
  imageUrl: string;
  imageHint: string;
};

export type UserProfile = {
  name: string;
  email: string;
  avatarUrl?: string;
};
