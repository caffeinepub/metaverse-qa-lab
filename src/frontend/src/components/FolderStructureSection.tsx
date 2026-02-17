import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { folderStructure } from '../content/folderStructure';
import { FolderTree, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function FolderStructureSection() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(folderStructure.tree);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="folder-structure" className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            Framework Folder Structure
          </h2>
          <p className="text-muted-foreground text-lg">
            Organized directory layout for the QA automation framework with clear separation of tests, data, reports, and configurations.
          </p>
        </div>

        <Card className="border-pink-500/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-pink-400 to-purple-500">
                  <FolderTree className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle>Directory Tree</CardTitle>
                  <CardDescription>{folderStructure.description}</CardDescription>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px] w-full rounded-lg border border-pink-500/20 bg-muted/50">
              <pre className="p-6 text-sm font-mono">
                {folderStructure.tree}
              </pre>
            </ScrollArea>
          </CardContent>
        </Card>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <Card className="border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-lg">Tests</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Organized by layer (web, mobile, API) and suite type (smoke, regression, e2e) for clear test organization and execution.
            </CardContent>
          </Card>

          <Card className="border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-lg">Data & Configs</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Test data, environment configurations, and tool settings separated from test logic for easy maintenance.
            </CardContent>
          </Card>

          <Card className="border-green-500/20">
            <CardHeader>
              <CardTitle className="text-lg">Reports & Artifacts</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Dedicated folders for Allure/Extent reports, screenshots, logs, and other test artifacts for traceability.
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
