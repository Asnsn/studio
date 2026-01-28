'use client';
import AuthCheck from '@/components/auth/AuthCheck';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ServiceOrderSummarizerPage() {
  
  return (
    <AuthCheck>
        <Card>
            <CardHeader>
            <CardTitle>Ordens de Serviço</CardTitle>
            <CardDescription>
                Esta funcionalidade foi desativada.
            </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center text-center text-muted-foreground h-40">
                    <p>A funcionalidade de IA para ordens de serviço foi removida.</p>
                </div>
            </CardContent>
        </Card>
    </AuthCheck>
  );
}
