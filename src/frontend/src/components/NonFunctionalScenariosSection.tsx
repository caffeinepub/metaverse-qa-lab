import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { nonFunctionalScenarios } from '../content/nonFunctionalScenarios';
import { Zap, TrendingUp, Shield, Eye } from 'lucide-react';

const categoryIcons = {
  Performance: Zap,
  Scalability: TrendingUp,
  Security: Shield,
  Accessibility: Eye
};

const categoryColors = {
  Performance: 'from-yellow-400 to-orange-500',
  Scalability: 'from-green-400 to-emerald-500',
  Security: 'from-red-400 to-pink-500',
  Accessibility: 'from-purple-400 to-indigo-500'
};

export default function NonFunctionalScenariosSection() {
  const categories = ['Performance', 'Scalability', 'Security', 'Accessibility'] as const;

  return (
    <section id="non-functional-scenarios" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Non-Functional Test Scenarios
          </h2>
          <p className="text-muted-foreground text-lg">
            Black-box non-functional scenarios validating performance, scalability, security, and accessibility through externally observable behavior.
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
            const scenarios = nonFunctionalScenarios.filter(s => s.category === category);
            const Icon = categoryIcons[category];
            const gradient = categoryColors[category];

            return (
              <TabsContent key={category} value={category} className="space-y-6">
                {scenarios.map(scenario => (
                  <Card key={scenario.id} className="border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-br ${gradient}`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{scenario.title}</CardTitle>
                            <CardDescription className="mt-1">
                              <Badge variant="secondary">{scenario.id}</Badge>
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{scenario.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-cyan-400">Test Approach</h4>
                        <p className="text-sm text-muted-foreground">{scenario.testApproach}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-green-400">Acceptance Criteria</h4>
                        <ul className="space-y-2">
                          {scenario.acceptanceCriteria.map((criteria, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <span className="text-green-400 mt-0.5">✓</span>
                              <span>{criteria}</span>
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
