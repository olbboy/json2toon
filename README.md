# JSON to TOON Converter

A modern web application that converts JSON data to TOON (Token-Oriented Object Notation) format with real-time token counting and savings display for multiple LLM models.

## Features

- 🔄 **Real-time Conversion**: Convert JSON to TOON format instantly
- 📊 **Token Counting**: Accurate token counting for multiple LLM models (GPT-4, GPT-3.5, Claude)
- 💰 **Savings Display**: See exactly how many tokens you save (typically 30-60%)
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 📋 **Copy & Download**: Easy copying and file download functionality
- 🖱️ **Drag & Drop**: Upload JSON files by dragging them into the interface
- ✅ **JSON Validation**: Real-time JSON validation with helpful error messages

## What is TOON?

TOON (Token-Oriented Object Notation) is a compact data serialization format designed specifically for Large Language Model (LLM) input. It dramatically reduces token usage compared to JSON while maintaining data integrity.

### Benefits
- **30-60% fewer tokens** for uniform data structures
- **Cost savings** on LLM API calls
- **Optimized for tabular data** and uniform arrays
- **Compatible with all major LLMs**

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd j2t
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select a Model**: Choose your target LLM model (GPT-4, Claude, etc.)
2. **Input JSON**: Paste your JSON data or drag & drop a JSON file
3. **Convert**: Click "Convert to TOON" to see the optimized format
4. **Review Savings**: See the token count reduction and percentage savings
5. **Copy/Download**: Use the converted TOON format in your LLM prompts

## Example

**Original JSON:**
```json
{
  "users": [
    { "id": 1, "name": "Alice", "role": "admin" },
    { "id": 2, "name": "Bob", "role": "user" }
  ]
}
```

**TOON Format:**
```
users[2]{id,name,role}:
 1,Alice,admin
 2,Bob,user
```

**Result:** ~40% fewer tokens!

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Tokenization**: gpt-tokenizer, @anthropic-ai/tokenizer
- **TOON Libraries**: @toon-format/toon, @ayushmanmishra/toon
- **Deployment**: Vercel

## Project Structure

```
src/
├── components/         # React components
│   ├── InputPanel.tsx
│   ├── OutputPanel.tsx
│   ├── ModelSelector.tsx
│   └── TokenStats.tsx
├── hooks/             # Custom React hooks
│   └── useConverter.ts
├── services/          # Business logic
│   ├── tokenizer.ts
│   ├── toonConverter.ts
│   └── jsonValidator.ts
├── types/             # TypeScript definitions
│   └── index.ts
├── utils/             # Utility functions
│   └── calculations.ts
└── App.tsx           # Main application component
```

## Deployment

The application is automatically deployed to Vercel when code is pushed to the main branch.

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy to Vercel:
   ```bash
   npx vercel
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Links

- [TOON Format Specification](https://github.com/toon-format/toon)
- [Live Demo](https://your-domain.vercel.app)
- [Report Issues](https://github.com/your-username/j2t/issues)