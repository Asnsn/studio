'use client';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Wrench, PlusCircle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Equipment } from '@/lib/types';
import AuthCheck from '@/components/auth/AuthCheck';
import { Button } from '@/components/ui/button';

const statusTranslations: Record<'Online' | 'Offline' | 'Manutenção', string> = {
  Online: 'Online',
  Offline: 'Offline',
  Manutenção: 'Manutenção',
};

export default function EquipmentPage() {
  const firestore = useFirestore();
  const { data: equipments, loading } = useCollection<Equipment>(
    firestore ? collection(firestore, 'equipments') : null
  );

  const getStatusVariant = (status: 'Online' | 'Offline' | 'Manutenção') => {
    switch (status) {
      case 'Online':
        return 'default';
      case 'Offline':
        return 'destructive';
      case 'Manutenção':
        return 'secondary';
    }
  };

  return (
    <AuthCheck>
      <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Equipamentos</h1>
          <Link href="/equipment/new">
              <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Novo Equipamento
              </Button>
          </Link>
      </div>

      {loading && (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      {!loading && (!equipments || equipments.length === 0) && (
        <Alert>
          <Wrench className="h-4 w-4" />
          <AlertTitle>Nenhum Equipamento Cadastrado</AlertTitle>
          <AlertDescription>
            Ainda não há equipamentos cadastrados. Comece adicionando um novo equipamento.
          </AlertDescription>
        </Alert>
      )}

      {!loading && equipments && equipments.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipments.map((equipment) => (
            <Card key={equipment.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
              <CardHeader className="p-0">
                <Image
                  src={equipment.imageUrl}
                  alt={`Image of ${equipment.name}`}
                  width={600}
                  height={400}
                  className="aspect-video w-full object-cover"
                  data-ai-hint={equipment.imageHint}
                />
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <CardTitle className="mb-2 text-xl">{equipment.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{equipment.type}</p>
              </CardContent>
              <CardFooter className="flex justify-between bg-muted/50 p-4">
                <Badge variant={getStatusVariant(equipment.status)}>{statusTranslations[equipment.status]}</Badge>
                <Link href={`/equipment/${equipment.id}`} className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  Detalhes <ArrowRight className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </AuthCheck>
  );
}
