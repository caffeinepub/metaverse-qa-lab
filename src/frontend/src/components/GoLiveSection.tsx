import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { Rocket, Copy, Check, Terminal, Globe, Server, CheckCircle2 } from 'lucide-react';
import { goLiveContent } from '../content/goLive';

export default function GoLiveSection() {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCommand(id);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  const CodeBlock = ({ command, id }: { command: string; id: string }) => (
    <div className="relative group">
      <div className="bg-muted/50 border border-cyan-500/20 rounded-lg p-4 font-mono text-sm overflow-x-auto">
        <code className="text-cyan-400">{command}</code>
      </div>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => copyToClipboard(command, id)}
      >
        {copiedCommand === id ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </Button>
    </div>
  );

  return (
    <section id="go-live" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500">
              <Rocket className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {goLiveContent.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {goLiveContent.subtitle}
          </p>
        </div>

        {/* Description Card */}
        <Card className="mb-8 border-cyan-500/20 bg-card/50 backdrop-blur">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              {goLiveContent.description}
            </p>
          </CardContent>
        </Card>

        {/* Prerequisites */}
        <Card className="mb-8 border-cyan-500/20 bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-cyan-400" />
              <CardTitle>{goLiveContent.prerequisites.title}</CardTitle>
            </div>
            <CardDescription>
              Ensure you have the following set up before deployment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {goLiveContent.prerequisites.items.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-cyan-500/50">
                      {item.label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  {item.command && (
                    <CodeBlock command={item.command} id={`prereq-${index}`} />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Commands */}
        <Card className="mb-8 border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <CardTitle>Quick Deploy Commands</CardTitle>
            </div>
            <CardDescription>
              Copy and paste these commands for fast deployment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">
                  Local
                </Badge>
                <span className="text-sm text-muted-foreground">Deploy to local replica</span>
              </div>
              <CodeBlock command={goLiveContent.quickCommands.local} id="quick-local" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">
                  Mainnet
                </Badge>
                <span className="text-sm text-muted-foreground">Deploy to Internet Computer</span>
              </div>
              <CodeBlock command={goLiveContent.quickCommands.mainnet} id="quick-mainnet" />
            </div>
          </CardContent>
        </Card>

        {/* Deployment Steps */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Local Deployment */}
          <Card className="border-cyan-500/20 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <CardTitle>{goLiveContent.localDeploy.title}</CardTitle>
              </div>
              <CardDescription>
                {goLiveContent.localDeploy.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {goLiveContent.localDeploy.steps.map((step, index) => (
                  <AccordionItem key={index} value={`local-${index}`}>
                    <AccordionTrigger className="text-left">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-cyan-500/50">
                          {index + 1}
                        </Badge>
                        <span>{step.label}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pt-2">
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        {step.command && (
                          <CodeBlock command={step.command} id={`local-${index}`} />
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Mainnet Deployment */}
          <Card className="border-blue-500/20 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" />
                <CardTitle>{goLiveContent.mainnetDeploy.title}</CardTitle>
              </div>
              <CardDescription>
                {goLiveContent.mainnetDeploy.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {goLiveContent.mainnetDeploy.steps.map((step, index) => (
                  <AccordionItem key={index} value={`mainnet-${index}`}>
                    <AccordionTrigger className="text-left">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-blue-500/50">
                          {index + 1}
                        </Badge>
                        <span>{step.label}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pt-2">
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        {step.command && (
                          <CodeBlock command={step.command} id={`mainnet-${index}`} />
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Verification Checklist */}
        <Card className="border-cyan-500/20 bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <CardTitle>{goLiveContent.verification.title}</CardTitle>
            </div>
            <CardDescription>
              Verify your deployment is working correctly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {goLiveContent.verification.checklist.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
