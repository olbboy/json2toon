#!/usr/bin/env node

// Debug script for TOON conversion testing
// This script will test both TOON libraries with sample data

import { encode as toonEncode, decode as toonDecode } from '@toon-format/toon';
import { encode as ayushEncode } from '@ayushmanmishra/toon';

// Test data cases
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
    name: "Nested structure",
    data: { "data": { "metadata": { "tags": ["tag1", "tag2"] } } }
  },
  {
    name: "Complex array with mixed data",
    data: {
      "employees": [
        { "id": 1, "name": "Alice", "role": "admin", "active": true },
        { "id": 2, "name": "Bob", "role": "user", "active": false },
        { "id": 3, "name": "Charlie", "role": "moderator", "active": true }
      ]
    }
  },
  {
    name: "Mixed types",
    data: {
      "string": "hello",
      "number": 42,
      "boolean": true,
      "null": null,
      "array": [1, 2, 3],
      "object": { "nested": "value" }
    }
  }
];

console.log("=== TOON Conversion Debug Analysis ===\n");

async function debugToonConversion() {
  for (const testCase of testCases) {
    console.log(`🧪 Testing: ${testCase.name}`);
    console.log(`📄 Input JSON:`, JSON.stringify(testCase.data, null, 2));
    
    // Test @toon-format/toon library
    console.log("\n📦 Testing @toon-format/toon:");
    try {
      const toonResult = toonEncode(testCase.data);
      console.log(`✅ Encoded: ${toonResult}`);
      console.log(`📏 Length: ${toonResult.length} characters`);
      
      // Test decoding back
      try {
        const decoded = toonDecode(toonResult);
        console.log(`🔄 Decoded: ${JSON.stringify(decoded, null, 2)}`);
        console.log(`✅ Round-trip successful: ${JSON.stringify(decoded) === JSON.stringify(testCase.data)}`);
      } catch (decodeError) {
        console.log(`❌ Decode error: ${decodeError.message}`);
      }
    } catch (encodeError) {
      console.log(`❌ Encode error: ${encodeError.message}`);
    }
    
    // Test @ayushmanmishra/toon library
    console.log("\n📦 Testing @ayushmanmishra/toon:");
    try {
      const ayushResult = ayushEncode(testCase.data);
      console.log(`✅ Encoded: ${ayushResult}`);
      console.log(`📏 Length: ${ayushResult.length} characters`);
      console.log(`❓ Decode function: Not available in this library`);
    } catch (encodeError) {
      console.log(`❌ Encode error: ${encodeError.message}`);
    }
    
    console.log("\n" + "=".repeat(80) + "\n");
  }
  
  // Test expected TOON format examples
  console.log("🎯 Expected TOON Format Examples:");
  console.log("For array of objects: users[2]{id,name,role}:");
  console.log("Expected format:");
  console.log(" 1,Alice,admin");
  console.log(" 2,Bob,user");
  console.log("\nLet's see what we actually get...\n");
  
  // Test the specific example from README
  const readmeExample = {
    "users": [
      { "id": 1, "name": "Alice", "role": "admin" },
      { "id": 2, "name": "Bob", "role": "user" }
    ]
  };
  
  console.log("🔍 Testing README example:");
  console.log("Input:", JSON.stringify(readmeExample, null, 2));
  
  try {
    const toonResult = toonEncode(readmeExample);
    console.log(`@toon-format/toon result: "${toonResult}"`);
  } catch (e) {
    console.log(`@toon-format/toon error: ${e.message}`);
  }
  
  try {
    const ayushResult = ayushEncode(readmeExample);
    console.log(`@ayushmanmishra/toon result: "${ayushResult}"`);
  } catch (e) {
    console.log(`@ayushmanmishra/toon error: ${e.message}`);
  }
}

// Test library versions and availability
console.log("📚 Library Information:");
try {
  console.log("@toon-format/toon: Available");
  console.log("- encode function:", typeof toonEncode);
  console.log("- decode function:", typeof toonDecode);
} catch (e) {
  console.log("@toon-format/toon: Error -", e.message);
}

try {
  console.log("@ayushmanmishra/toon: Available");
  console.log("- encode function:", typeof ayushEncode);
} catch (e) {
  console.log("@ayushmanmishra/toon: Error -", e.message);
}

console.log("\n");

// Run the debug tests
debugToonConversion().catch(console.error);