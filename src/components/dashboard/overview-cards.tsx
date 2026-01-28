import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket, Wrench, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { tickets, equipments } from '@/lib/data';

export function OverviewCards() {
  const openTickets = tickets.filter(t => t.status === 'Aberto' || t.status === 'Em Progresso').length;
  const equipmentOnline = equipments.filter(e => e.status === 'Online').length;
  const urgentIssues = tickets.filter(t => t.priority === 'Urgente' && t.status !== 'Fechado').length;
  const resolvedToday = 0; // Placeholder for more complex logic

  const stats = [
    {
      title: 'Tickets Abertos',
      value: openTickets,
      icon: Ticket,
      color: 'text-primary',
    },
    {
      title: 'Equipamentos Online',
      value: `${equipmentOnline} / ${equipments.length}`,
      icon: Wrench,
      color: 'text-green-500',
    },
    {
      title: 'Problemas Urgentes',
      value: urgentIssues,
      icon: AlertTriangle,
      color: 'text-destructive',
    },
    {
      title: 'Resolvidos Hoje',
      value: resolvedToday,
      icon: CheckCircle2,
      color: 'text-emerald-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
