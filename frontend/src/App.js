import React, { useState, useEffect } from 'react';
import '@/App.css';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dashboard from '@/components/Dashboard';
import ChatWidget from '@/components/ChatWidget';
import PromptOptimizer from '@/components/PromptOptimizer';
import { Toaster } from '@/components/ui/sonner';
import { Sparkles } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-background selection:bg-primary/10 selection:text-foreground" data-testid="app-container">
      <Toaster />
      
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b" data-testid="app-header">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight font-ebg" data-testid="app-title">
              TokenWise
            </h1>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full" data-testid="main-tabs">
            <TabsList className="grid w-full grid-cols-3" data-testid="tabs-list">
              <TabsTrigger value="dashboard" data-testid="nav-dashboard-tab">Dashboard</TabsTrigger>
              <TabsTrigger value="chat" data-testid="nav-chat-tab">Chat</TabsTrigger>
              <TabsTrigger value="optimizer" data-testid="nav-optimizer-tab">Optimizer</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8" data-testid="main-content">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsContent value="dashboard" className="mt-0" data-testid="dashboard-content">
            <Dashboard />
          </TabsContent>
          
          <TabsContent value="chat" className="mt-0" data-testid="chat-content">
            <ChatWidget />
          </TabsContent>
          
          <TabsContent value="optimizer" className="mt-0" data-testid="optimizer-content">
            <PromptOptimizer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;