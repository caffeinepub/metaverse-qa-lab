import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { functionalScenarios, featureGroups } from '../content/functionalScenarios';
import { CheckCircle2, Play, Target } from 'lucide-react';

export default function FunctionalScenariosSection() {
  const [selectedFeature, setSelectedFeature] = useState<string>('all');

  const filteredScenarios = selectedFeature === 'all'
    ? functionalScenarios
    : functionalScenarios.filter(s => s.feature === selectedFeature);

  return (
    <section id="functional-scenarios" className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Functional Test Scenarios
          </h2>
          <p className="text-muted-foreground text-lg">
            Black-box functional scenarios covering all platform features. Each scenario defines inputs, actions, and expected outcomes without referencing internal implementation.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <Badge
            variant={selectedFeature === 'all' ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => setSelectedFeature('all')}
          >
            All Features
          </Badge>
          {featureGroups.map(feature => (
            <Badge
              key={feature}
              variant={selectedFeature === feature ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedFeature(feature)}
            >
              {feature}
            </Badge>
          ))}
        </div>

        <div className="grid gap-6">
          {filteredScenarios.map(scenario => (
            <Card key={scenario.id} className="border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{scenario.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Badge variant="secondary">{scenario.id}</Badge>
                      <Badge variant="outline">{scenario.feature}</Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="inputs" className="border-cyan-500/20">
                    <AccordionTrigger className="hover:text-cyan-400">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        <span>Inputs</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {scenario.inputs.map((input, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{input}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="actions" className="border-cyan-500/20">
                    <AccordionTrigger className="hover:text-cyan-400">
                      <div className="flex items-center gap-2">
                        <Play className="w-4 h-4" />
                        <span>Actions</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ol className="space-y-2">
                        {scenario.actions.map((action, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-cyan-400 font-mono text-sm mt-0.5">{idx + 1}.</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ol>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="outcomes" className="border-cyan-500/20">
                    <AccordionTrigger className="hover:text-cyan-400">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Expected Outcomes</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {scenario.expectedOutcomes.map((outcome, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
