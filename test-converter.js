#!/usr/bin/env node

// Test the actual ToonConverter class to debug current implementation
import { ToonConverter } from './src/services/toonConverter.ts';

const testCases = [
  {
    name: "Simple object",
    data: { "name": "Alice", "age": 30 }
  },
  {
    name: "Array of objects", 
    data: { "users": [{"id": 1, "name": "Alice"}, {"id": 2, "name": "Bob"}] }
  },
  {
    name: "README example",
    data: {
      "users": [
        { "id": 1, "name": "Alice", "role": "admin" },
        { "id": 2, "name": "Bob", "role": "user" }
      ]
    }
  }
];

console.log("=== ToonConverter Class Debug ===\n");

async function testToonConverter() {
  for (const testCase of testCases) {
    console.log(`🧪 Testing: ${testCase.name}`);
    console.log(`📄 Input JSON:`, JSON.stringify(testCase.data, null, 2));
    
    // Test JSON to TOON conversion
    const result = ToonConverter.convertJsonToToon(testCase.data);
    
    if (result.success) {
      console.log(`✅ Conversion successful`);
      console.log(`📤 TOON Output:`);
      console.log(`"${result.data}"`);
      console.log(`📏 Length: ${result.data.length} characters`);
      
      // Test TOON to JSON conversion (round trip)
      const backResult = ToonConverter.convertToonToJson(result.data);
      if (backResult.success) {
        console.log(`🔄 Round-trip successful`);
        console.log(`📥 JSON Back:`, backResult.data);
        
        // Check if data matches
        const originalStr = JSON.stringify(testCase.data);
        const backStr = JSON.stringify(JSON.parse(backResult.data));
        console.log(`✅ Data integrity: ${originalStr === backStr}`);
      } else {
        console.log(`❌ Round-trip failed: ${backResult.error}`);
      }
    } else {
      console.log(`❌ Conversion failed: ${result.error}`);
    }
    
    console.log("\n" + "=".repeat(60) + "\n");
  }
}

testToonConverter().catch(console.error);