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
          Maintenance Forecast
        </CardTitle>
        <CardDescription>Equipment needing attention soon.</CardDescription>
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
                            <p className="font-bold text-destructive">Overdue</p>
                        ) : (
                            <p className="font-semibold">{e.daysUntil} days</p>
                        )}
                      <p className="text-xs text-muted-foreground">Next: {new Date(e.nextMaintenance).toLocaleDateString()}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-40">
            <Wrench className="h-8 w-8 mb-2" />
            <p>No upcoming maintenance in the next 30 days.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
