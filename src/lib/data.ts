import type { Ticket, Equipment } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img || { imageUrl: 'https://picsum.photos/seed/placeholder/600/400', imageHint: 'placeholder' };
};

export const tickets: Ticket[] = [
  {
    id: 'T-7248',
    customer: { name: 'Global Industries', email: 'contact@global.com' },
    subject: 'Compressor Unit Failure',
    status: 'Open',
    priority: 'Urgent',
    assignedTo: 'Alice Johnson',
    createdAt: '2024-08-14T10:00:00Z',
  },
  {
    id: 'T-7249',
    customer: { name: 'Quantum Solutions', email: 'support@quantum.com' },
    subject: 'Network connectivity issue on server rack 2',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Bob Williams',
    createdAt: '2024-08-14T09:30:00Z',
  },
  {
    id: 'T-7250',
    customer: { name: 'Starlight Logistics', email: 'help@starlight.com' },
    subject: 'Forklift battery not charging',
    status: 'Resolved',
    priority: 'Medium',
    assignedTo: 'Charlie Brown',
    createdAt: '2024-08-13T15:00:00Z',
  },
  {
    id: 'T-7251',
    customer: { name: 'Apex Manufacturing', email: 'info@apex.com' },
    subject: 'CNC machine calibration required',
    status: 'Open',
    priority: 'Medium',
    assignedTo: 'Diana Prince',
    createdAt: '2024-08-15T11:00:00Z',
  },
  {
    id: 'T-7252',
    customer: { name: 'Innovate Corp', email: 'service@innovate.com' },
    subject: 'HVAC unit not cooling effectively',
    status: 'Closed',
    priority: 'Low',
    assignedTo: 'Eve Adams',
    createdAt: '2024-07-20T12:00:00Z',
  },
  {
    id: 'T-7253',
    customer: { name: 'Global Industries', email: 'contact@global.com' },
    subject: 'Routine maintenance check for generator',
    status: 'Open',
    priority: 'Low',
    assignedTo: 'Frank White',
    createdAt: '2024-08-15T14:00:00Z',
  },
];

export const equipments: Equipment[] = [
  {
    id: 'EQ-001',
    name: 'Industrial Generator X5',
    type: 'Generator',
    status: 'Online',
    lastMaintenance: '2024-06-01',
    nextMaintenance: '2024-12-01',
    location: 'Warehouse A, Section 1',
    ...findImage('equipment-1')
  },
  {
    id: 'EQ-002',
    name: 'Main Server Rack',
    type: 'Server',
    status: 'Online',
    lastMaintenance: '2024-08-01',
    nextMaintenance: '2025-02-01',
    location: 'Data Center, Row 3',
    ...findImage('equipment-2')
  },
  {
    id: 'EQ-003',
    name: 'Rooftop HVAC Unit',
    type: 'HVAC',
    status: 'Offline',
    lastMaintenance: '2024-05-15',
    nextMaintenance: '2024-08-20',
    location: 'Building C Rooftop',
    ...findImage('equipment-3')
  },
  {
    id: 'EQ-004',
    name: 'Forklift FL-2000',
    type: 'Vehicle',
    status: 'Maintenance',
    lastMaintenance: '2024-08-10',
    nextMaintenance: '2024-09-10',
    location: 'Warehouse B, Loading Bay',
    ...findImage('equipment-4')
  },
  {
    id: 'EQ-005',
    name: 'CNC Mill Pro',
    type: 'Machinery',
    status: 'Online',
    lastMaintenance: '2024-07-20',
    nextMaintenance: '2024-08-25',
    location: 'Workshop 1',
    ...findImage('equipment-5')
  },
];
