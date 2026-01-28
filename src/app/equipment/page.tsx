import Link from 'next/link';
import Image from 'next/image';
import { equipments } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Wrench } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const statusTranslations: Record<"Online" | "Offline" | "Manutenção", string> = {
  Online: 'Online',
  Offline: 'Offline',
  Manutenção: 'Manutenção',
};

export default function EquipmentPage() {

  if (equipments.length === 0) {
    return (
        <Alert>
            <Wrench className="h-4 w-4" />
            <AlertTitle>Nenhum Equipamento</AlertTitle>
            <AlertDescription>
                Não há equipamentos cadastrados ainda. A funcionalidade para adicionar equipamentos será implementada em breve.
            </AlertDescription>
        </Alert>
    )
  }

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
  );
}
