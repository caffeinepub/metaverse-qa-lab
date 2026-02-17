import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { testCases, features, techniques } from '../content/testCases';
import { Search, Filter } from 'lucide-react';

export default function TestCaseCatalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFeature, setSelectedFeature] = useState<string>('all');
  const [selectedTechnique, setSelectedTechnique] = useState<string>('all');

  const filteredCases = testCases.filter(tc => {
    const matchesSearch = tc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tc.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFeature = selectedFeature === 'all' || tc.feature === selectedFeature;
    const matchesTechnique = selectedTechnique === 'all' || tc.technique === selectedTechnique;
    return matchesSearch && matchesFeature && matchesTechnique;
  });

  const priorityColors = {
    High: 'bg-red-500/20 text-red-400 border-red-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Low: 'bg-green-500/20 text-green-400 border-green-500/30'
  };

  return (
    <section id="test-cases" className="py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">
            Test Case Catalog
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive test cases designed using black-box techniques: equivalence partitioning, boundary value analysis, and workflow validation.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search test cases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedFeature} onValueChange={setSelectedFeature}>
            <SelectTrigger>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by feature" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Features</SelectItem>
              {features.map(feature => (
                <SelectItem key={feature} value={feature}>{feature}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedTechnique} onValueChange={setSelectedTechnique}>
            <SelectTrigger>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by technique" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Techniques</SelectItem>
              {techniques.map(technique => (
                <SelectItem key={technique} value={technique}>{technique}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mb-4 text-sm text-muted-foreground">
          Showing {filteredCases.length} of {testCases.length} test cases
        </div>

        <div className="grid gap-6">
          {filteredCases.map(testCase => (
            <Card key={testCase.id} className="border-green-500/20 hover:border-green-500/40 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{testCase.title}</CardTitle>
                    <CardDescription className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{testCase.id}</Badge>
                      <Badge variant="outline">{testCase.feature}</Badge>
                      <Badge variant="outline">{testCase.technique}</Badge>
                      <Badge className={priorityColors[testCase.priority]}>
                        {testCase.priority} Priority
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 text-cyan-400">Preconditions</h4>
                  <ul className="space-y-1">
                    {testCase.preconditions.map((pre, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-cyan-400">•</span>
                        <span>{pre}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-purple-400">Test Data</h4>
                  <ul className="space-y-1">
                    {testCase.testData.map((data, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-purple-400">•</span>
                        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">{data}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-yellow-400">Test Steps</h4>
                  <ol className="space-y-2">
                    {testCase.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <span className="text-yellow-400 font-mono text-xs bg-muted px-2 py-1 rounded min-w-[2rem] text-center">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-green-400">Expected Results</h4>
                  <ul className="space-y-2">
                    {testCase.expectedResults.map((result, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-green-400">✓</span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
