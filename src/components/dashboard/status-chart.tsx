'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { equipments } from '@/lib/data';
import { ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

const statusData = equipments.reduce(
  (acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>
);

const chartData = [
  { name: 'Online', total: statusData.Online || 0, fill: 'hsl(var(--chart-1))' },
  { name: 'Manutenção', total: statusData.Maintenance || 0, fill: 'hsl(var(--chart-4))' },
  { name: 'Offline', total: statusData.Offline || 0, fill: 'hsl(var(--chart-3))' },
];

const chartConfig = {
  total: {
    label: 'Contagem',
  },
} satisfies ChartConfig;

export function StatusChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Status dos Equipamentos</CardTitle>
        <CardDescription>Um resumo do status operacional atual de todos os equipamentos.</CardDescription>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  );
}
