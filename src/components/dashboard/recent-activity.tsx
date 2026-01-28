import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { tickets } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function RecentActivity() {
  const recentTickets = tickets.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade Recente</CardTitle>
        <CardDescription>Um registro dos tickets criados mais recentemente.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTickets.map((ticket) => (
            <div key={ticket.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://i.pravatar.cc/40?u=${ticket.customer.email}`} data-ai-hint="person face" />
                <AvatarFallback>{ticket.customer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{ticket.subject}</p>
                <p className="text-sm text-muted-foreground">{ticket.customer.name}</p>
              </div>
              <div className="ml-auto text-sm text-muted-foreground">{new Date(ticket.createdAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
