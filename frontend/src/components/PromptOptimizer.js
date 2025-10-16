import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Loader2, Sparkles, TrendingDown, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PromptOptimizer = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzePrompt = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt to optimize');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/optimizer/analyze`, {
        prompt: prompt
      });

      setResult(response.data);
      toast.success('Optimization complete!');
    } catch (error) {
      console.error('Error optimizing prompt:', error);
      toast.error('Failed to optimize prompt. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="prompt-optimizer">
      <div>
        <h2 className="text-2xl font-semibold font-ebg mb-2">Prompt Optimizer</h2>
        <p className="text-muted-foreground">
          Optimize your prompts to reduce token usage and costs
        </p>
      </div>

      {/* Input Section */}
      <Card data-testid="prompt-input-card">
        <CardHeader>
          <CardTitle>Original Prompt</CardTitle>
          <CardDescription>Enter your prompt to analyze and optimize</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Paste your prompt here..."
            className="min-h-[200px] font-mono text-sm"
            data-testid="prompt-input"
          />
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {prompt.length > 0 && `${prompt.split(' ').length} words`}
            </div>
            <Button
              onClick={analyzePrompt}
              disabled={loading || !prompt.trim()}
              data-testid="optimizer-analyze-button"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze & Optimize
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          data-testid="optimizer-result"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Optimization Results</CardTitle>
                <Badge
                  variant="secondary"
                  className="text-lg px-3 py-1"
                  style={{ backgroundColor: 'hsl(var(--success))', color: 'white' }}
                  data-testid="savings-badge"
                >
                  <TrendingDown className="mr-1 h-4 w-4" />
                  {result.savings_percent.toFixed(1)}% savings
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Token Comparison */}
              <div className="grid grid-cols-2 gap-4" data-testid="token-comparison">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground">Original Tokens</div>
                    <div className="text-3xl font-semibold mt-2" data-testid="original-tokens">
                      {result.original_tokens}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground">Optimized Tokens</div>
                    <div className="text-3xl font-semibold mt-2 text-[hsl(var(--success))]" data-testid="optimized-tokens">
                      {result.optimized_tokens}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Optimized Prompt */}
              <div data-testid="optimized-prompt-section">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))]" />
                  Optimized Prompt
                </h4>
                <Card className="bg-muted/30">
                  <CardContent className="pt-6">
                    <p className="text-sm font-mono whitespace-pre-wrap" data-testid="optimized-prompt-text">
                      {result.optimized_prompt}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Optimization Tips */}
              <Accordion type="single" collapsible data-testid="optimization-suggestions">
                <AccordionItem value="suggestions">
                  <AccordionTrigger className="text-base font-medium">
                    Optimization Suggestions
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 mt-2">
                      {result.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start gap-2" data-testid={`suggestion-${index}`}>
                          <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(result.optimized_prompt);
                    toast.success('Copied to clipboard!');
                  }}
                  data-testid="copy-optimized-button"
                >
                  Copy Optimized
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setPrompt(result.optimized_prompt)}
                  data-testid="use-optimized-button"
                >
                  Use as Input
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Tips Card */}
      {!result && (
        <Card data-testid="optimizer-tips-card">
          <CardHeader>
            <CardTitle className="text-lg">Optimization Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Remove unnecessary filler words and redundant phrases</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Use clear, concise language without sacrificing clarity</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Combine related instructions into single statements</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Replace lengthy examples with brief, focused ones</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PromptOptimizer;