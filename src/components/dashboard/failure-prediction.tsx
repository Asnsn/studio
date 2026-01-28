'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { equipments } from '@/lib/data';
import { differenceInDays, isBefore } from 'date-fns';
import { Wrench, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export function FailurePrediction() {
  const upcomingMaintenance = equipments
    .map(e => ({
      ...e,
      daysUntil: differenceInDays(new Date(e.nextMaintenance), new Date()),
    }))
    .filter(e => e.daysUntil <= 30 && e.daysUntil >= -7) // show recently due as well
    .sort((a, b) => a.daysUntil - b.daysUntil);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Previsão de Manutenção
        </CardTitle>
        <CardDescription>Equipamentos que precisam de atenção em breve.</CardDescription>
      </CardHeader>
      <CardContent>
        {upcomingMaintenance.length > 0 ? (
          <ul className="space-y-4">
            {upcomingMaintenance.map(e => (
              <li key={e.id}>
                <Link href={`/equipment/${e.id}`} className="block p-3 rounded-lg hover:bg-accent -m-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{e.name}</p>
                      <p className="text-sm text-muted-foreground">{e.type}</p>
                    </div>
                    <div className="text-right">
                        {isBefore(new Date(e.nextMaintenance), new Date()) ? (
                            <p className="font-bold text-destructive">Vencido</p>
                        ) : (
                            <p className="font-semibold">{e.daysUntil} dias</p>
                        )}
                      <p className="text-xs text-muted-foreground">Próxima: {new Date(e.nextMaintenance).toLocaleDateString()}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-40">
            <Wrench className="h-8 w-8 mb-2" />
            <p>Nenhuma manutenção futura nos próximos 30 dias.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
