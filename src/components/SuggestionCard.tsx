import React from 'react';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';


export const SuggestionCard = ({ title, description, onAction }: { title: string, description: string, onAction: () => void }) => {
    return (
        <Card className="mb-4">
            <CardContent className="p-4">
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{description}</p>
                <Button size="sm" onClick={onAction}>Hızlı Aksiyon</Button>
            </CardContent>
        </Card>
    );
};


















