'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const exampleText = `Cliente: João da Silva
Data: 15/08/2024
Modelo: Compressor Industrial ZR-5000

Descrição do problema:
Cliente relata que a unidade está fazendo um barulho alto de moagem na inicialização e desliga intermitentemente após 10-15 minutos de operação. O código de erro E-451 é exibido no console. A inspeção visual mostra algum vazamento de óleo ao redor da junta principal. A unidade é crítica para sua linha de produção, portanto, uma resolução rápida é necessária.

Ações tomadas:
Nenhuma ainda. Agendado para diagnóstico imediato.`;


export default function ServiceOrderSummarizerPage() {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      toast({
        title: 'Entrada Necessária',
        description: 'Por favor, insira uma ordem de serviço para resumir.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setSummary('');

    // AI summarization logic placeholder
    try {
      // In a real app, you would call your AI flow here.
      // e.g., const result = await summarizeServiceOrder({ text: inputText });
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
      
      const placeholderSummary = {
        problem: "Ruído alto de moagem na inicialização, paradas intermitentes e vazamento de óleo.",
        partsNeeded: "Junta principal, potencialmente rolamentos do motor.",
        urgency: "Alta (crítico para a linha de produção do cliente)."
      };

      setSummary(
`**Problema:** ${placeholderSummary.problem}
**Peças Potencialmente Necessárias:** ${placeholderSummary.partsNeeded}
**Urgência:** ${placeholderSummary.urgency}`
      );

    } catch (error) {
      toast({
        title: 'Falha ao Resumir',
        description: 'Ocorreu um erro ao resumir o texto. Por favor, tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fillExample = () => {
    setInputText(exampleText);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Entrada de Ordem de Serviço</CardTitle>
          <CardDescription>
            Cole o texto da ordem de serviço abaixo ou{' '}
            <Button variant="link" onClick={fillExample} className="p-0 h-auto">
              use um exemplo
            </Button>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <Textarea
              placeholder="Digite o texto da ordem de serviço aqui..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={15}
              className="font-code"
            />
            <Button onClick={handleSummarize} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Resumindo...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Resumir
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Resumo</CardTitle>
          <CardDescription>Informações chave extraídas da ordem de serviço.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-3">
              <div className="h-4 bg-muted rounded animate-pulse w-1/4"></div>
              <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-muted rounded animate-pulse w-full"></div>
            </div>
          )}
          {summary && !isLoading && (
            <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: summary.replace(/\n/g, '<br />') }} />
          )}
          {!summary && !isLoading && (
            <div className="flex items-center justify-center text-center text-muted-foreground h-40">
              <p>O resumo aparecerá aqui.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
