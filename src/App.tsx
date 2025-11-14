import { useConverter } from './hooks/useConverter';
import { ModelSelector } from './components/ModelSelector';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';

function App() {
  const {
    jsonInput,
    setJsonInput,
    toonOutput,
    originalTokens,
    convertedTokens,
    conversionStats,
    selectedModel,
    setSelectedModel,
    isValidJson,
    validationError,
    isConverting,
    conversionError,
    convertToToon,
    clearAll,
    copyToClipboard
  } = useConverter();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            JSON to TOON Converter
          </h1>
          <p className="text-gray-600 mb-4">
            Convert JSON to Token-Oriented Object Notation with real-time token savings
          </p>
          <ModelSelector 
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
            className="justify-center"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InputPanel
            jsonInput={jsonInput}
            onInputChange={setJsonInput}
            originalTokens={originalTokens}
            isValidJson={isValidJson}
            validationError={validationError}
            onConvert={convertToToon}
            onClear={clearAll}
            isConverting={isConverting}
          />
          
          <OutputPanel
            toonOutput={toonOutput}
            convertedTokens={convertedTokens}
            conversionStats={conversionStats}
            conversionError={conversionError}
            onCopy={copyToClipboard}
          />
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">About TOON Format</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Token Efficiency</h4>
              <p>TOON format reduces token usage by 30-60% compared to JSON, saving you money on LLM API calls.</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Best For</h4>
              <p>Uniform arrays of objects, tabular data, and structured datasets with consistent fields.</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Supported Models</h4>
              <p>Optimized for GPT-4, GPT-3.5, Claude, and other major language models.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            TOON (Token-Oriented Object Notation) is designed for efficient LLM prompts.{' '}
            <a 
              href="https://github.com/toon-format/toon" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Learn more
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;