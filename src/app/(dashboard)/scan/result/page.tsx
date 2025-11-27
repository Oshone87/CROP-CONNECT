"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

function ScanResultContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const scanResults = useStore((state) => state.scanResults);
  const result = scanResults.find((r) => r.id === id);

  if (!result) {
    return <div>Result not found</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/scan">
            <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <h2 className="text-3xl font-bold tracking-tight">Analysis Result</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Uploaded Image</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image 
                        src={result.imageUrl} 
                        alt="Scanned crop" 
                        fill 
                        className="object-cover"
                    />
                </div>
            </CardContent>
        </Card>

        <div className="space-y-6">
            <Card className="border-l-4 border-l-red-500">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-xl text-red-600 flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5" />
                                {result.diseaseName} Detected
                            </CardTitle>
                            <CardDescription>
                                Confidence: {(result.confidence * 100).toFixed(0)}%
                            </CardDescription>
                        </div>
                        <Badge variant="destructive">High Risk</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {result.description}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Recommended Treatments
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                        {result.treatments.map((t, i) => (
                            <li key={i}>{t}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

export default function ScanResultPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScanResultContent />
    </Suspense>
  );
}
