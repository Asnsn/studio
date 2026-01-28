import { equipments } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar, MapPin, Tag, Wrench } from 'lucide-react';

const statusTranslations: Record<'Online' | 'Offline' | 'Maintenance', string> = {
  Online: 'Online',
  Offline: 'Offline',
  Maintenance: 'Manutenção',
};

export default function EquipmentDetailsPage({ params }: { params: { id: string } }) {
  const equipment = equipments.find((e) => e.id === params.id);

  if (!equipment) {
    notFound();
  }

  const getStatusVariant = (status: 'Online' | 'Offline' | 'Maintenance') => {
    switch (status) {
      case 'Online':
        return 'default';
      case 'Offline':
        return 'destructive';
      case 'Maintenance':
        return 'secondary';
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="md:w-1/2">
          <Image
            src={equipment.imageUrl}
            alt={`Imagem de ${equipment.name}`}
            width={600}
            height={400}
            className="rounded-lg object-cover shadow-lg"
            data-ai-hint={equipment.imageHint}
          />
        </div>
        <div className="flex flex-col justify-center space-y-4 md:w-1/2">
          <h1 className="font-headline text-4xl font-bold">{equipment.name}</h1>
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-muted-foreground" />
            <p className="text-lg text-muted-foreground">{equipment.type}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Status:</span>
            <Badge variant={getStatusVariant(equipment.status)}>{statusTranslations[equipment.status]}</Badge>
          </div>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Manutenção
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Última Manutenção</p>
                <p className="font-medium">{new Date(equipment.lastMaintenance).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Próxima Agendada</p>
                <p className="font-medium">{new Date(equipment.nextMaintenance).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Localização
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">{equipment.location}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
