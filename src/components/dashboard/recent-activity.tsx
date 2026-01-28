'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Ticket } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import AuthCheck from '@/components/auth/AuthCheck';
import Link from 'next/link';


export function RecentActivity() {
  const firestore = useFirestore();
  const { data: recentTickets, loading } = useCollection<Ticket>(
    firestore ? query(collection(firestore, 'tickets'), orderBy('createdAt', 'desc'), limit(5)) : null
  );

  return (
    <AuthCheck>
        <Card>
        <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>Um registro dos tickets criados mais recentemente.</CardDescription>
        </CardHeader>
        <CardContent>
            {loading && (
                <div className="flex items-center justify-center h-24">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            )}
            {!loading && (!recentTickets || recentTickets.length === 0) && (
                <div className="text-center text-muted-foreground p-8">
                    Nenhuma atividade recente.
                </div>
            )}
            {!loading && recentTickets && recentTickets.length > 0 && (
                <div className="space-y-4">
                {recentTickets.map((ticket) => (
                    <Link href={`/tickets/${ticket.id}`} key={ticket.id} className="flex items-center p-2 -m-2 rounded-lg hover:bg-accent">
                    <Avatar className="h-9 w-9">
                        <AvatarFallback>{ticket.customerName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{ticket.subject}</p>
                        <p className="text-sm text-muted-foreground">{ticket.customerName}</p>
                    </div>
                    <div className="ml-auto text-sm text-muted-foreground">{ticket.createdAt.toDate().toLocaleDateString()}</div>
                    </Link>
                ))}
                </div>
            )}
        </CardContent>
        </Card>
    </AuthCheck>
  );
}
