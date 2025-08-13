'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { getBudgetRecommendations } from "@/actions/spendwise";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function BudgetRecommendations() {
    const [loading, setLoading] = useState(false);
    const [recommendations, setRecommendations] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGetRecommendations = async () => {
        setLoading(true);
        setError(null);
        setRecommendations(null);

        const result = await getBudgetRecommendations();

        if (result.success) {
            setRecommendations(result.recommendations);
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>AI-Powered Suggestions</CardTitle>
                <CardDescription>Get personalized tips to reach your financial goals faster.</CardDescription>
            </CardHeader>
            <CardContent>
                {recommendations && (
                    <Alert className="mb-4 bg-primary/10 border-primary/20">
                         <Sparkles className="h-4 w-4 !text-primary" />
                        <AlertTitle className="font-semibold text-primary">Your Personal Recommendations</AlertTitle>
                        <AlertDescription className="text-foreground/80">
                            {recommendations}
                        </AlertDescription>
                    </Alert>
                )}
                 {error && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>
                            {error}
                        </AlertDescription>
                    </Alert>
                )}
                <Button onClick={handleGetRecommendations} disabled={loading} className="w-full">
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                       <>
                         <Sparkles className="mr-2 h-4 w-4" />
                         Generate Smart Suggestions
                       </>
                    )}
                </Button>
            </CardContent>
        </Card>
    )
}
