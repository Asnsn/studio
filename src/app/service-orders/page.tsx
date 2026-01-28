'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const exampleText = `Customer: John Doe
Date: 2024-08-15
Model: ZR-5000 Industrial Compressor

Issue description:
Customer reports the unit is making a loud grinding noise on startup and intermittently shuts down after 10-15 minutes of operation. Error code E-451 is displayed on the console. Visual inspection shows some oil leakage around the main gasket. The unit is critical for their production line, so a quick resolution is required.

Actions taken:
None yet. Scheduled for immediate diagnostics.`;


export default function ServiceOrderSummarizerPage() {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!inputText.trim()) {
      toast({
        title: 'Input Required',
        description: 'Please enter a service order to summarize.',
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
        problem: "Loud grinding noise on startup, intermittent shutdowns, and oil leakage.",
        partsNeeded: "Main gasket, potentially motor bearings.",
        urgency: "High (critical for customer's production line)."
      };

      setSummary(
`**Problem:** ${placeholderSummary.problem}
**Potential Parts Needed:** ${placeholderSummary.partsNeeded}
**Urgency:** ${placeholderSummary.urgency}`
      );

    } catch (error) {
      toast({
        title: 'Summarization Failed',
        description: 'An error occurred while summarizing the text. Please try again.',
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
          <CardTitle>Service Order Input</CardTitle>
          <CardDescription>
            Paste the service order text below or{' '}
            <Button variant="link" onClick={fillExample} className="p-0 h-auto">
              use an example
            </Button>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <Textarea
              placeholder="Enter service order text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={15}
              className="font-code"
            />
            <Button onClick={handleSummarize} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Summarizing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Summarize
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
          <CardDescription>Key information extracted from the service order.</CardDescription>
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
              <p>The summary will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
