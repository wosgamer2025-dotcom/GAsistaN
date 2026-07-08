import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';


export const AssistantInsightWidget = ({ plan, distribution }: { plan: string[], distribution: string }) => {
    return (
        <Card>
            <CardHeader><CardTitle>Asistan İçgörüleri</CardTitle></CardHeader>
            <CardContent>
                <p className="font-semibold">Plan Önerisi:</p>
                <ul className="list-disc ml-4 mb-2">
                    {plan.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
                <p className="font-semibold">Dağılım Tavsiyesi:</p>
                <p>{distribution}</p>
            </CardContent>
        </Card>
    );
};


















