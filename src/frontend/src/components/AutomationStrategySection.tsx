import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { automationStrategy } from '../content/automationStrategy';
import { Globe, Smartphone, Server } from 'lucide-react';

const layerIcons = {
  'Web Automation (Selenium/Playwright)': Globe,
  'Mobile Automation (Appium)': Smartphone,
  'API Validation': Server
};

export default function AutomationStrategySection() {
  return (
    <section id="automation-strategy" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            Automation Strategy
          </h2>
          <p className="text-muted-foreground text-lg">
            Black-box automation approach for Web, Mobile, and API layers with suite groupings and entry point definitions.
          </p>
        </div>

        <Tabs defaultValue="0" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            {automationStrategy.map((layer, idx) => {
              const Icon = layerIcons[layer.name as keyof typeof layerIcons];
              return (
                <TabsTrigger key={idx} value={idx.toString()} className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {layer.name.split(' ')[0]}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {automationStrategy.map((layer, idx) => {
            const Icon = layerIcons[layer.name as keyof typeof layerIcons];
            return (
              <TabsContent key={idx} value={idx.toString()} className="space-y-6">
                <Card className="border-orange-500/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-orange-400 to-red-500">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-2xl">{layer.name}</CardTitle>
                    </div>
                    <CardDescription className="text-base">{layer.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-cyan-400 text-lg">Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {layer.tools.map((tool, toolIdx) => (
                          <Badge key={toolIdx} variant="secondary">{tool}</Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 text-purple-400 text-lg">Black-Box Entry Points</h4>
                      <ul className="space-y-2">
                        {layer.entryPoints.map((entry, entryIdx) => (
                          <li key={entryIdx} className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span className="text-sm">{entry}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-4 text-green-400 text-lg">Suite Groupings</h4>
                      <div className="grid gap-4">
                        {layer.suiteGroups.map((group, groupIdx) => (
                          <Card key={groupIdx} className="border-green-500/20 bg-card/50">
                            <CardHeader className="pb-3">
                              <CardTitle className="text-lg">{group.name}</CardTitle>
                              <CardDescription>{group.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <ul className="space-y-1">
                                {group.examples.map((example, exIdx) => (
                                  <li key={exIdx} className="flex items-start gap-2 text-sm">
                                    <span className="text-green-400">→</span>
                                    <span>{example}</span>
                                  </li>
                                ))}
                              </ul>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
