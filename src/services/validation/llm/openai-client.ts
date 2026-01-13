import { config } from 'dotenv'
import { HumanMessage, SystemMessage } from '@langchain/core/messages'
import { ChatOpenAI } from '@langchain/openai'

// Ensure environment variables are loaded
config()

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface LLMResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

// Model configurations
const MODEL_CONFIGS = {
  'gpt-4o-mini': {
    modelName: 'openai/gpt-4o-mini',
    maxTokens: 4000,
  },
} as const

type ModelName = keyof typeof MODEL_CONFIGS

/**
 * Get the OpenRouter ChatOpenAI instance
 */
function getOpenRouterClient(model: ModelName = 'gpt-4o-mini', temperature: number = 0.7, maxTokens?: number) {
  const modelConfig = MODEL_CONFIGS[model]

  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY environment variable is not set. Please add it to your .env file.')
  }

  // Set OPENAI_API_KEY for LangChain's internal OpenAI SDK client
  // The SDK checks for this env var even when openAIApiKey is passed
  process.env.OPENAI_API_KEY = apiKey

  return new ChatOpenAI({
    modelName: modelConfig.modelName,
    temperature,
    maxTokens: maxTokens || modelConfig.maxTokens,
    streaming: false,
    openAIApiKey: apiKey,
    configuration: {
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'IdeaAudit',
      },
    },
  })
}

/**
 * Generic LLM call function with JSON response parsing and retry logic
 */
export async function callLLM<T = any>(
  messages: LLMMessage[],
  options?: {
    model?: ModelName
    temperature?: number
    maxTokens?: number
    responseFormat?: 'text' | 'json_object'
    retries?: number
  },
): Promise<LLMResponse<T>> {
  const maxRetries = options?.retries || 2
  let lastError: Error | null = null

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const modelName = options?.model || 'gpt-4o-mini'
      const client = getOpenRouterClient(modelName, options?.temperature || 0.7, options?.maxTokens)

      if (attempt > 0) {
        console.log(`Retry attempt ${attempt}/${maxRetries} for LLM call`)
        // Wait before retry (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000))
      }

      const response = await executeLLMCall<T>(client, messages, options)
      return response
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Unknown error')
      console.error(`LLM call attempt ${attempt + 1} failed:`, lastError.message)

      if (attempt === maxRetries) {
        break
      }
    }
  }

  return {
    success: false,
    error: `LLM call failed after ${maxRetries + 1} attempts: ${lastError?.message}`
  }
}

async function executeLLMCall<T>(
  client: ChatOpenAI,
  messages: LLMMessage[],
  options?: {
    model?: ModelName
    temperature?: number
    maxTokens?: number
    responseFormat?: 'text' | 'json_object'
  },
): Promise<LLMResponse<T>> {
  try {

    // Convert messages to LangChain format
    const lcMessages = messages.map((msg) => {
      if (msg.role === 'system') {
        return new SystemMessage(msg.content)
      }
      return new HumanMessage(msg.content)
    })

    // For JSON mode, add instructions to the last message
    if (options?.responseFormat === 'json_object') {
      const lastMessage = lcMessages[lcMessages.length - 1]
      if (lastMessage instanceof HumanMessage) {
        lastMessage.content = `${lastMessage.content}\n\nIMPORTANT: You must respond with a valid JSON object only. Do not include any markdown formatting, code blocks, or additional text.`
      }
    }

    const response = await client.invoke(lcMessages)

    const content = response.content as string
    if (!content) {
      return { success: false, error: 'No content in response' }
    }

    // Parse JSON if requested
    let data: T
    if (options?.responseFormat === 'json_object') {
      try {
        // Remove markdown code blocks if present
        const cleanContent = content
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .replace(/```typescript\n?/g, '')
          .replace(/```javascript\n?/g, '')
          .trim()

        // Try to parse JSON
        data = JSON.parse(cleanContent) as T

        // Basic validation - check if it's actually an object
        if (typeof data !== 'object' || data === null) {
          console.error('Invalid JSON structure:', data)
          return { success: false, error: 'Response is not a valid JSON object' }
        }
      } catch (e) {
        console.error('JSON parse error:', content.slice(0, 500))
        console.error('Parse error details:', e)
        return {
          success: false,
          error: `Failed to parse JSON response: ${e instanceof Error ? e.message : 'Unknown error'}`
        }
      }
    } else {
      data = content as T
    }

    // Get usage from response metadata if available
    const usage = response.usage_metadata
      ? {
          promptTokens: response.usage_metadata.input_tokens || 0,
          completionTokens: response.usage_metadata.output_tokens || 0,
          totalTokens: response.usage_metadata.total_tokens || 0,
        }
      : undefined

    return {
      success: true,
      data,
      usage,
    }
  } catch (error) {
    console.error('OpenRouter API error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Streaming LLM call for progress updates
 */
export async function callLLMStream(
  messages: LLMMessage[],
  onChunk: (chunk: string) => void,
  options?: {
    model?: ModelName
    temperature?: number
    maxTokens?: number
  },
): Promise<LLMResponse<string>> {
  try {
    const modelName = options?.model || 'gpt-4o-mini'
    const client = getOpenRouterClient(modelName, options?.temperature || 0.7)

    // Convert messages to LangChain format
    const lcMessages = messages.map((msg) => {
      if (msg.role === 'system') {
        return new SystemMessage(msg.content)
      }
      return new HumanMessage(msg.content)
    })

    const stream = await client.stream(lcMessages)

    let fullContent = ''

    for await (const chunk of stream) {
      const content = chunk.content as string
      if (content) {
        fullContent += content
        onChunk(content)
      }
    }

    return {
      success: true,
      data: fullContent,
    }
  } catch (error) {
    console.error('OpenRouter streaming error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Batch LLM calls for parallel processing
 */
export async function callLLMBatch<T = any>(
  messageGroups: LLMMessage[][],
  options?: {
    model?: ModelName
    temperature?: number
    maxTokens?: number
  },
): Promise<LLMResponse<T>[]> {
  const promises = messageGroups.map((messages) => callLLM<T>(messages, options))

  return Promise.all(promises)
}

// Re-export model names for use in other files
export { MODEL_CONFIGS }
export type { ModelName }
