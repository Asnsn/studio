'use client';

import * as React from 'react';
import type { Ticket } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MoreHorizontal, ArrowUpDown, ChevronsUpDown, PlusCircle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, orderBy, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import AuthCheck from '@/components/auth/AuthCheck';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

type SortKey = 'customerName' | 'status' | 'priority' | 'createdAt';
type SortDirection = 'asc' | 'desc';

const priorityTranslations: Record<Ticket['priority'], string> = {
  Baixa: 'Baixa',
  Média: 'Média',
  Alta: 'Alta',
  Urgente: 'Urgente',
};

export default function TicketsPage() {
  const router = useRouter();
  const firestore = useFirestore();
  const [filter, setFilter] = React.useState('');
  const [sortConfig, setSortConfig] = React.useState<{
    key: SortKey;
    direction: SortDirection;
  } | null>({ key: 'createdAt', direction: 'desc' });
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [priorityFilter, setPriorityFilter] = React.useState<string>('all');

  const ticketsQuery = React.useMemo(() => {
    if (!firestore) return null;

    const constraints = [];
    if (statusFilter !== 'all') {
      constraints.push(where('status', '==', statusFilter));
    }
    if (priorityFilter !== 'all') {
      constraints.push(where('priority', '==', priorityFilter));
    }
    if (sortConfig) {
      constraints.push(orderBy(sortConfig.key, sortConfig.direction));
    }
    
    return query(collection(firestore, 'tickets'), ...constraints);
  }, [firestore, statusFilter, priorityFilter, sortConfig]);

  const { data: tickets, loading } = useCollection<Ticket>(ticketsQuery);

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
      case 'Resolvido':
        return 'default';
      case 'Fechado': return 'outline';
      default: return 'default';
    }
  };

  const filteredTickets = React.useMemo(() => {
    if (!tickets) return [];
    if (filter) {
      return tickets.filter((ticket) =>
        ticket.subject.toLowerCase().includes(filter.toLowerCase()) ||
        ticket.customerName.toLowerCase().includes(filter.toLowerCase()) ||
        ticket.id.toLowerCase().includes(filter.toLowerCase())
      );
    }
    return tickets;
  }, [tickets, filter]);

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const SortableHeader = ({ sortKey, children }: { sortKey: SortKey, children: React.ReactNode }) => (
    <Button variant="ghost" onClick={() => requestSort(sortKey)} className="px-0 hover:bg-transparent">
      {children}
      {sortConfig?.key === sortKey ? (
        sortConfig.direction === 'asc' ? <ArrowUpDown className="ml-2 h-4 w-4" /> : <ArrowUpDown className="ml-2 h-4 w-4" />
      ) : (
        <ChevronsUpDown className="ml-2 h-4 w-4 opacity-30" />
      )}
    </Button>
  );

  return (
    <AuthCheck>
      <Card>
        <CardContent className="p-0">
          <div className="p-4 flex items-center gap-4">
            <Input
              placeholder="Filtrar tickets..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="max-w-sm"
            />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="Aberto">Aberto</SelectItem>
                <SelectItem value="Em Progresso">Em Progresso</SelectItem>
                <SelectItem value="Resolvido">Resolvido</SelectItem>
                <SelectItem value="Fechado">Fechado</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por prioridade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Prioridades</SelectItem>
                <SelectItem value="Baixa">Baixa</SelectItem>
                <SelectItem value="Média">Média</SelectItem>
                <SelectItem value="Alta">Alta</SelectItem>
                <SelectItem value="Urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
            <Link href="/tickets/new" className="ml-auto">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Novo Ticket
              </Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID do Ticket</TableHead>
                  <TableHead><SortableHeader sortKey="customerName">Cliente</SortableHeader></TableHead>
                  <TableHead className="min-w-[300px]">Assunto</TableHead>
                  <TableHead><SortableHeader sortKey="status">Status</SortableHeader></TableHead>
                  <TableHead><SortableHeader sortKey="priority">Prioridade</SortableHeader></TableHead>
                  <TableHead><SortableHeader sortKey="createdAt">Criado em</SortableHeader></TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">Carregando tickets...</TableCell>
                  </TableRow>
                ) : filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium font-code">{ticket.id.substring(0, 7).toUpperCase()}</TableCell>
                    <TableCell>{ticket.customerName}</TableCell>
                    <TableCell>{ticket.subject}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(ticket.status)} className={ticket.status === 'Resolvido' ? 'bg-[#90EE90] text-black hover:bg-green-300' : ''}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getPriorityVariant(ticket.priority)}>{priorityTranslations[ticket.priority]}</Badge>
                    </TableCell>
                    <TableCell>{ticket.createdAt.toDate().toLocaleDateString()}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Ações</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => router.push(`/tickets/${ticket.id}`)}>Ver Detalhes</DropdownMenuItem>
                          <DropdownMenuItem>Atribuir</DropdownMenuItem>
                          <DropdownMenuItem>Marcar como Resolvido</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {!loading && filteredTickets.length === 0 && (
            <div className="text-center text-muted-foreground p-8">
              Nenhum ticket encontrado.
            </div>
          )}
        </CardContent>
      </Card>
    </AuthCheck>
  );
}
