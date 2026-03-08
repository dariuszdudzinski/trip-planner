import { openai } from '@ai-sdk/openai';
import { ToolLoopAgent } from 'ai';

export const theAgent = new ToolLoopAgent({
  model: openai('gpt-4o-mini'),
  tools: {
    // web_search: openai.tools.webSearch({
    //   searchContextSize: 'low',
    //   userLocation: {
    //     type: 'approximate',
    //     city: 'San Francisco',
    //     region: 'California',
    //     country: 'US',
    //   },
    // }),
  },
});