import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { risks } from '../content/riskAnalysis';
import { AlertTriangle, Zap, TrendingUp, Shield, Eye } from 'lucide-react';

const categoryIcons = {
  Performance: Zap,
  Scalability: TrendingUp,
  Security: Shield,
  Accessibility: Eye
};

const severityColors = {
  High: 'bg-red-500/20 text-red-400 border-red-500/30',
  Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Low: 'bg-green-500/20 text-green-400 border-green-500/30'
};

export default function RiskAnalysisSection() {
  const categories = ['Performance', 'Scalability', 'Security', 'Accessibility'] as const;

  return (
    <section id="risk-analysis" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            Risk Analysis
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive risk assessment with black-box validation and mitigation strategies tied to platform features.
          </p>
        </div>

        <Tabs defaultValue="Performance" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            {categories.map(category => {
              const Icon = categoryIcons[category];
              return (
                <TabsTrigger key={category} value={category} className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {category}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map(category => {
            const categoryRisks = risks.filter(r => r.category === category);
            const Icon = categoryIcons[category];

            return (
              <TabsContent key={category} value={category} className="space-y-6">
                {categoryRisks.map(risk => (
                  <Card key={risk.id} className="border-red-500/20 hover:border-red-500/40 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3 flex-1">
                          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                          <div className="flex-1">
                            <CardTitle className="text-xl mb-2">{risk.title}</CardTitle>
                            <CardDescription className="flex flex-wrap items-center gap-2">
                              <Badge variant="secondary">{risk.id}</Badge>
                              <Badge className={severityColors[risk.severity]}>
                                {risk.severity} Severity
                              </Badge>
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{risk.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-cyan-400">Affected Features</h4>
                        <div className="flex flex-wrap gap-2">
                          {risk.affectedFeatures.map((feature, idx) => (
                            <Badge key={idx} variant="outline">{feature}</Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 text-green-400">Black-Box Mitigations</h4>
                        <ul className="space-y-2">
                          {risk.blackBoxMitigations.map((mitigation, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <span className="text-green-400 mt-0.5">✓</span>
                              <span>{mitigation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
