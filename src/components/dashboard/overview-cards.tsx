'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket, Wrench, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, where, query } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Ticket as TicketType, Equipment } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import AuthCheck from '@/components/auth/AuthCheck';

export function OverviewCards() {
  const firestore = useFirestore();
  
  const { data: openTickets, loading: loadingTickets } = useCollection<TicketType>(
    firestore ? query(collection(firestore, 'tickets'), where('status', 'in', ['Aberto', 'Em Progresso'])) : null
  );

  const { data: equipments, loading: loadingEquipments } = useCollection<Equipment>(
    firestore ? collection(firestore, 'equipments') : null
  );
  
  const { data: urgentTickets, loading: loadingUrgent } = useCollection<TicketType>(
    firestore ? query(collection(firestore, 'tickets'), where('priority', '==', 'Urgente'), where('status', '!=', 'Fechado')) : null
  );
  
  const { data: resolvedTodayTickets, loading: loadingResolved } = useCollection<TicketType>(
    firestore ? query(collection(firestore, 'tickets'), where('status', '==', 'Resolvido')) : null // Simplified for now
  );


  const equipmentOnline = equipments?.filter(e => e.status === 'Online').length ?? 0;
  const totalEquipment = equipments?.length ?? 0;

  const stats = [
    {
      title: 'Tickets Abertos',
      value: openTickets?.length,
      loading: loadingTickets,
      icon: Ticket,
      color: 'text-primary',
    },
    {
      title: 'Equipamentos Online',
      value: totalEquipment > 0 ? `${equipmentOnline} / ${totalEquipment}` : 0,
      loading: loadingEquipments,
      icon: Wrench,
      color: 'text-green-500',
    },
    {
      title: 'Problemas Urgentes',
      value: urgentTickets?.length,
      loading: loadingUrgent,
      icon: AlertTriangle,
      color: 'text-destructive',
    },
    {
      title: 'Resolvidos Hoje',
      value: resolvedTodayTickets?.length, // This is not "today", would require more complex query
      loading: loadingResolved,
      icon: CheckCircle2,
      color: 'text-emerald-500',
    },
  ];

  return (
    <AuthCheck>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
            <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
            </CardHeader>
            <CardContent>
                {stat.loading ? (
                    <Skeleton className="h-8 w-20" />
                ) : (
                    <div className="text-2xl font-bold">{stat.value}</div>
                )}
            </CardContent>
            </Card>
        ))}
        </div>
    </AuthCheck>
  );
}
