'use client';

import * as React from 'react';
import { tickets as allTickets } from '@/lib/data';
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
import { MoreHorizontal, ArrowUpDown, ChevronsUpDown } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type SortKey = keyof Ticket | 'customer.name';
type SortDirection = 'asc' | 'desc';

const statusTranslations: Record<Ticket['status'], string> = {
  Open: 'Aberto',
  'In Progress': 'Em Progresso',
  Resolved: 'Resolvido',
  Closed: 'Fechado',
};

const priorityTranslations: Record<Ticket['priority'], string> = {
  Low: 'Baixa',
  Medium: 'Média',
  High: 'Alta',
  Urgent: 'Urgente',
};


export default function TicketsPage() {
  const [tickets, setTickets] = React.useState<Ticket[]>(allTickets);
  const [filter, setFilter] = React.useState('');
  const [sortConfig, setSortConfig] = React.useState<{
    key: SortKey;
    direction: SortDirection;
  } | null>(null);
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [priorityFilter, setPriorityFilter] = React.useState<string>('all');


  const getPriorityVariant = (priority: 'Low' | 'Medium' | 'High' | 'Urgent') => {
    switch (priority) {
      case 'Low': return 'secondary';
      case 'Medium': return 'default';
      case 'High': return 'outline'; // This will be themed. Let's adjust
      case 'Urgent': return 'destructive';
      default: return 'default';
    }
  };

  const getStatusVariant = (status: Ticket['status']) => {
    switch (status) {
      case 'Open': return 'default';
      case 'In Progress': return 'secondary';
      case 'Resolved':
        // Custom green for resolved
        return 'default';
      case 'Closed': return 'outline';
      default: return 'default';
    }
  };

  const sortedAndFilteredTickets = React.useMemo(() => {
    let filteredTickets = allTickets;

    if (filter) {
      filteredTickets = filteredTickets.filter((ticket) =>
        ticket.subject.toLowerCase().includes(filter.toLowerCase()) ||
        ticket.customer.name.toLowerCase().includes(filter.toLowerCase()) ||
        ticket.id.toLowerCase().includes(filter.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filteredTickets = filteredTickets.filter(t => t.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filteredTickets = filteredTickets.filter(t => t.priority === priorityFilter);
    }


    if (sortConfig !== null) {
      return [...filteredTickets].sort((a, b) => {
        let aValue, bValue;
        if (sortConfig.key === 'customer.name') {
          aValue = a.customer.name;
          bValue = b.customer.name;
        } else {
          aValue = a[sortConfig.key as keyof Ticket];
          bValue = b[sortConfig.key as keyof Ticket];
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredTickets;
  }, [filter, statusFilter, priorityFilter, sortConfig]);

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
              <SelectItem value="Open">Aberto</SelectItem>
              <SelectItem value="In Progress">Em Progresso</SelectItem>
              <SelectItem value="Resolved">Resolvido</SelectItem>
              <SelectItem value="Closed">Fechado</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filtrar por prioridade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Prioridades</SelectItem>
              <SelectItem value="Low">Baixa</SelectItem>
              <SelectItem value="Medium">Média</SelectItem>
              <SelectItem value="High">Alta</SelectItem>
              <SelectItem value="Urgent">Urgente</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><SortableHeader sortKey="id">ID do Ticket</SortableHeader></TableHead>
                <TableHead><SortableHeader sortKey="customer.name">Cliente</SortableHeader></TableHead>
                <TableHead className="min-w-[300px]">Assunto</TableHead>
                <TableHead><SortableHeader sortKey="status">Status</SortableHeader></TableHead>
                <TableHead><SortableHeader sortKey="priority">Prioridade</SortableHeader></TableHead>
                <TableHead><SortableHeader sortKey="createdAt">Criado em</SortableHeader></TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedAndFilteredTickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium font-code">{ticket.id}</TableCell>
                  <TableCell>{ticket.customer.name}</TableCell>
                  <TableCell>{ticket.subject}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(ticket.status)} className={ticket.status === 'Resolved' ? 'bg-[#90EE90] text-black hover:bg-green-300' : ''}>
                      {statusTranslations[ticket.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPriorityVariant(ticket.priority)}>{priorityTranslations[ticket.priority]}</Badge>
                  </TableCell>
                  <TableCell>{new Date(ticket.createdAt).toLocaleDateString()}</TableCell>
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
                        <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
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
        {sortedAndFilteredTickets.length === 0 && (
          <div className="text-center text-muted-foreground p-8">
            Nenhum ticket encontrado.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
