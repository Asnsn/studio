'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { Equipment } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import AuthCheck from '@/components/auth/AuthCheck';

const chartConfig = {
  total: {
    label: 'Contagem',
  },
  Online: {
    label: 'Online',
    color: 'hsl(var(--chart-1))',
  },
  Manutenção: {
    label: 'Manutenção',
    color: 'hsl(var(--chart-4))',
  },
  Offline: {
    label: 'Offline',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;


export function StatusChart() {
    const firestore = useFirestore();
    const { data: equipments, loading } = useCollection<Equipment>(
        firestore ? collection(firestore, 'equipments') : null
    );

    const statusData = equipments?.reduce(
        (acc, curr) => {
            acc[curr.status] = (acc[curr.status] || 0) + 1;
            return acc;
        },
        {} as Record<string, number>
    );

    const chartData = [
        { name: 'Online', total: statusData?.Online || 0, fill: 'var(--color-Online)' },
        { name: 'Manutenção', total: statusData?.Manutenção || 0, fill: 'var(--color-Manutenção)' },
        { name: 'Offline', total: statusData?.Offline || 0, fill: 'var(--color-Offline)' },
    ];


  return (
    <AuthCheck>
        <Card>
        <CardHeader>
            <CardTitle>Status dos Equipamentos</CardTitle>
            <CardDescription>Um resumo do status operacional atual de todos os equipamentos.</CardDescription>
        </CardHeader>
        <CardContent>
            {loading ? (
                 <div className="h-[300px] flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <ChartContainer config={chartConfig} className="h-[300px]">
                <BarChart accessibilityLayer data={chartData}>
                    <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    />
                    <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                    allowDecimals={false}
                    />
                    <Tooltip
                    cursor={{ fill: 'hsl(var(--accent))' }}
                    content={<ChartTooltipContent hideLabel />}
                    />
                    <Bar dataKey="total" radius={[4, 4, 0, 0]} />
                </BarChart>
                </ChartContainer>
            )}
        </CardContent>
        </Card>
    </AuthCheck>
  );
}
