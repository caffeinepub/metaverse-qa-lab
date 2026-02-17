import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cicdPlan } from '../content/cicdPlan';
import { GitBranch, Package, FileText, Settings } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CICDPlanSection() {
  const [copied, setCopied] = useState(false);

  const copyJenkinsfile = () => {
    navigator.clipboard.writeText(cicdPlan.jenkinsfile);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="cicd-plan" className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            CI/CD Integration Plan
          </h2>
          <p className="text-muted-foreground text-lg">
            Jenkins pipeline for automated test execution with Allure and Extent reporting, artifact retention, and parameterization.
          </p>
        </div>

        <Card className="mb-6 border-blue-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{cicdPlan.overview}</p>
          </CardContent>
        </Card>

        <Card className="mb-6 border-purple-500/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Jenkinsfile
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={copyJenkinsfile}
                className="text-xs"
              >
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
            <CardDescription>Complete Jenkins pipeline definition</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-xs">
              <code>{cicdPlan.jenkinsfile}</code>
            </pre>
          </CardContent>
        </Card>

        <Card className="mb-6 border-cyan-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Pipeline Stages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {cicdPlan.stages.map((stage, idx) => (
                <AccordionItem key={idx} value={`stage-${idx}`} className="border-cyan-500/20">
                  <AccordionTrigger className="hover:text-cyan-400">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{idx + 1}</Badge>
                      <span className="font-semibold">{stage.name}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{stage.description}</p>
                    <div>
                      <h5 className="font-semibold mb-2 text-sm text-cyan-400">Actions</h5>
                      <ul className="space-y-1">
                        {stage.actions.map((action, actionIdx) => (
                          <li key={actionIdx} className="flex items-start gap-2 text-sm">
                            <span className="text-cyan-400">→</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {stage.artifacts && (
                      <div>
                        <h5 className="font-semibold mb-2 text-sm text-green-400">Artifacts</h5>
                        <div className="flex flex-wrap gap-2">
                          {stage.artifacts.map((artifact, artIdx) => (
                            <Badge key={artIdx} variant="outline" className="text-xs">
                              {artifact}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card className="border-green-500/20">
            <CardHeader>
              <CardTitle className="text-lg">Allure Reporting</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {cicdPlan.reporting.allure.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-green-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-yellow-500/20">
            <CardHeader>
              <CardTitle className="text-lg">Extent Reporting</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {cicdPlan.reporting.extent.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-yellow-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="border-purple-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Parameterization
            </CardTitle>
            <CardDescription>{cicdPlan.parameterization.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {cicdPlan.parameterization.parameters.map((param, idx) => (
                <div key={idx} className="border border-purple-500/20 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-purple-400">{param.name}</h4>
                      <Badge variant="outline" className="mt-1 text-xs">{param.type}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{param.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {param.options.map((option, optIdx) => (
                      <Badge key={optIdx} variant="secondary" className="text-xs">
                        {option}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
