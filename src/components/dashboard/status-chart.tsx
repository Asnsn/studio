'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { equipments } from '@/lib/data';
import { ChartTooltipContent } from '@/components/ui/chart';

const statusData = equipments.reduce(
  (acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>
);

const chartData = [
  { name: 'Online', total: statusData.Online || 0, fill: 'hsl(var(--chart-1))' },
  { name: 'Maintenance', total: statusData.Maintenance || 0, fill: 'hsl(var(--chart-4))' },
  { name: 'Offline', total: statusData.Offline || 0, fill: 'hsl(var(--chart-3))' },
];

export function StatusChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Equipment Status</CardTitle>
        <CardDescription>A summary of the current operational status of all equipment.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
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
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--accent))' }}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar dataKey="total" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
