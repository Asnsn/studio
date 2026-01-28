'use client';

import { useParams, notFound } from 'next/navigation';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Ticket } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, User, Calendar, Shield, MessageSquare, ArrowLeft } from 'lucide-react';
import AuthCheck from '@/components/auth/AuthCheck';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const priorityTranslations: Record<Ticket['priority'], string> = {
  Baixa: 'Baixa',
  Média: 'Média',
  Alta: 'Alta',
  Urgente: 'Urgente',
};

const getPriorityVariant = (priority: Ticket['priority']) => {
    switch (priority) {
      case 'Baixa': return 'secondary';
      case 'Média': return 'default';
      case 'Alta': return 'outline'; 
      case 'Urgente': return 'destructive';
      default: return 'default';
    }
};

const getStatusVariant = (status: Ticket['status']) => {
    switch (status) {
      case 'Aberto': return 'default';
      case 'Em Progresso': return 'secondary';
      case 'Resolvido': return 'default';
      case 'Fechado': return 'outline';
      default: return 'default';
    }
};

export default function TicketDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const firestore = useFirestore();

  const { data: ticket, loading } = useDoc<Ticket>(
    firestore && id ? doc(firestore, 'tickets', id) : null
  );

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!ticket) {
    notFound();
  }

  return (
    <AuthCheck>
        <div className='mb-4'>
            <Button variant="outline" asChild>
                <Link href="/tickets">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para todos os tickets
                </Link>
            </Button>
        </div>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-2xl mb-2">{ticket.subject}</CardTitle>
                <CardDescription className="font-code text-xs">ID: {ticket.id}</CardDescription>
            </div>
            <Badge variant={getStatusVariant(ticket.status)} className={ticket.status === 'Resolvido' ? 'bg-green-100 text-green-800' : ''}>
                {ticket.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Separator className="my-4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
             <div className="flex items-center gap-3">
                <User className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">Cliente</p>
                    <p className="font-medium">{ticket.customerName}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">Criado em</p>
                    <p className="font-medium">{ticket.createdAt.toDate().toLocaleString()}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="text-sm text-muted-foreground">Prioridade</p>
                    <Badge variant={getPriorityVariant(ticket.priority)}>
                        {priorityTranslations[ticket.priority]}
                    </Badge>
                </div>
            </div>
          </div>
          <Separator className="my-4" />
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                <MessageSquare className='h-5 w-5' />
                Descrição do Problema
            </h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{ticket.description}</p>
          </div>
        </CardContent>
      </Card>
    </AuthCheck>
  );
}
