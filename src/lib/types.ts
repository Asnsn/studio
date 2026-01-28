export type Ticket = {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  subject: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  assignedTo: string;
  createdAt: string;
};

export type Equipment = {
  id: string;
  name: string;
  type: string;
  status: 'Online' | 'Offline' | 'Maintenance';
  lastMaintenance: string;
  nextMaintenance: string;
  location: string;
  imageUrl: string;
  imageHint: string;
};
