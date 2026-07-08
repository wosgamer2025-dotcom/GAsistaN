"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { generateProductivityReport, generateGoalReport, generateAiSummaryReport } from '@/lib/assistantService';
import { toast } from 'sonner';


export default function AssistantReportingPage() {
  const [reports, setReports] = useState<Record<string, string>>({});

  useEffect(() => {
    Promise.all([generateProductivityReport(), generateGoalReport(), generateAiSummaryReport()])
      .then(([prod, goal, summary]) => setReports({ prod, goal, summary }));
  }, []);

  const shareReport = (report: string) => {
    toast.success('Rapor paylaşıldı: ' + report);
  };

  return (
    <div className="p-8 grid gap-4">
      <h1 className="text-2xl font-bold mb-6">Asistan Raporları</h1>
      
      {Object.entries(reports).map(([key, value]) => (
        <Card key={key}>
            <CardHeader><CardTitle>{key.toUpperCase()}</CardTitle></CardHeader>
            <CardContent>
                <p className='mb-2'>{value as string}</p>
                <Button variant="outline" onClick={() => shareReport(value as string)}>Paylaş</Button>
            </CardContent>
        </Card>
      ))}
    </div>
  );
}




















