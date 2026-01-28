'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { useUser } from '@/firebase/auth/use-user';
import AuthCheck from '@/components/auth/AuthCheck';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

const ticketSchema = z.object({
  subject: z.string().min(5, 'O assunto deve ter pelo menos 5 caracteres.'),
  description: z.string().min(10, 'A descrição deve ter pelo menos 10 caracteres.'),
  priority: z.enum(['Baixa', 'Média', 'Alta', 'Urgente']),
});

export default function NewTicketPage() {
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const form = useForm<z.infer<typeof ticketSchema>>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      subject: '',
      description: '',
      priority: 'Média',
    },
  });

  const onSubmit = async (values: z.infer<typeof ticketSchema>) => {
    if (!firestore || !user) {
      toast({
        title: 'Erro de Autenticação',
        description: 'Você precisa estar logado para criar um ticket.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const ticketsCollection = collection(firestore, 'tickets');
      await addDoc(ticketsCollection, {
        ...values,
        status: 'Aberto',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        customerId: user.uid,
        customerName: user.displayName,
      });

      toast({
        title: 'Ticket Criado!',
        description: 'Seu ticket foi criado com sucesso.',
      });
      router.push('/tickets');
    } catch (error) {
      console.error('Error creating ticket:', error);
      toast({
        title: 'Erro ao Criar Ticket',
        description: 'Não foi possível criar o ticket. Tente novamente.',
        variant: 'destructive',
      });
    }
  };

  return (
    <AuthCheck>
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Criar Novo Ticket</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Assunto</FormLabel>
                        <FormControl>
                            <Input placeholder="Ex: Falha no compressor" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Prioridade</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione a prioridade" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="Baixa">Baixa</SelectItem>
                            <SelectItem value="Média">Média</SelectItem>
                            <SelectItem value="Alta">Alta</SelectItem>
                            <SelectItem value="Urgente">Urgente</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Descrição</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Descreva o problema em detalhes..."
                            className="resize-none"
                            rows={6}
                            {...field}
                            />
                        </FormControl>
                        <FormDescription>
                            Forneça o máximo de detalhes possível para nos ajudar a resolver o problema rapidamente.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Criar Ticket
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      
    </AuthCheck>
  );
}
