#!/usr/bin/env node

// Comprehensive test suite for TOON conversion implementation
// Validates format correctness, token efficiency, and specification compliance

import { ToonConverter } from './src/services/toonConverter.ts';
import { JsonValidator } from './src/services/jsonValidator.ts';

/**
 * Comprehensive test data covering all TOON format scenarios
 */
const TEST_CASES = {
  // Simple objects
  simple: {
    name: "Simple object",
    data: { "name": "Alice", "age": 30, "active": true },
    expectedPatterns: ["name:", "age:", "active:"]
  },
  
  // Uniform arrays - TOON's strength
  uniformArray: {
    name: "Uniform array (optimal for TOON)",
    data: {
      "users": [
        { "id": 1, "name": "Alice", "role": "admin" },
        { "id": 2, "name": "Bob", "role": "user" },
        { "id": 3, "name": "Carol", "role": "user" }
      ]
    },
    expectedPatterns: ["users[3]{", "id,name,role", "}:", "1,Alice,admin", "2,Bob,user", "3,Carol,user"]
  },
  
  // Mixed data types in arrays
  mixedArray: {
    name: "Array with mixed data types",
    data: {
      "items": [
        { "id": 1, "name": "Item 1", "price": 19.99, "available": true },
        { "id": 2, "name": "Item 2", "price": 29.99, "available": false },
        { "id": 3, "name": "Special Item", "price": 0, "available": true }
      ]
    },
    expectedPatterns: ["items[3]{", "id,name,price,available"]
  },
  
  // Nested structures with key folding
  nested: {
    name: "Nested structures (key folding test)",
    data: {
      "company": {
        "name": "Tech Corp",
        "employees": [
          {
            "personal": { "name": "Alice", "age": 30 },
            "work": { "department": "Engineering", "salary": 75000 }
          },
          {
            "personal": { "name": "Bob", "age": 25 },
            "work": { "department": "Design", "salary": 65000 }
          }
        ]
      }
    },
    expectedPatterns: ["company:", "name:"]
  },
  
  // Edge cases
  emptyArray: {
    name: "Empty array",
    data: { "empty": [] },
    expectedPatterns: ["empty[0]:"]
  },
  
  singleItem: {
    name: "Single item array", 
    data: { "single": [{ "id": 1, "value": "only" }] },
    expectedPatterns: ["single[1]{", "id,value", "}:"]
  },
  
  nullValues: {
    name: "Null values handling",
    data: { 
      "data": [
        { "id": 1, "name": "Alice", "optional": null },
        { "id": 2, "name": "Bob", "optional": "value" }
      ]
    },
    expectedPatterns: ["data[2]{"]
  },
  
  // Large uniform dataset (performance test)
  largeUniform: {
    name: "Large uniform dataset (100 items)",
    data: {
      "records": Array.from({ length: 100 }, (_, i) => ({
        "id": i + 1,
        "name": `User${i + 1}`,
        "email": `user${i + 1}@example.com`,
        "active": i % 2 === 0
      }))
    },
    expectedPatterns: ["records[100]{", "id,name,email,active", "}:"]
  },
  
  // Non-uniform array (less optimal for TOON)
  nonUniform: {
    name: "Non-uniform array (suboptimal)",
    data: {
      "mixed": [
        { "id": 1, "name": "Alice", "role": "admin" },
        { "id": 2, "name": "Bob" }, // missing role
        { "id": 3, "name": "Carol", "role": "user", "department": "Sales" } // extra field
      ]
    },
    expectedPatterns: ["mixed[3]"]
  },
  
  // README example for verification
  readmeExample: {
    name: "README example verification",
    data: {
      "users": [
        { "id": 1, "name": "Alice", "role": "admin" },
        { "id": 2, "name": "Bob", "role": "user" }
      ]
    },
    expectedPatterns: ["users[2]{id,name,role}:", "1,Alice,admin", "2,Bob,user"],
    expectedApproxTokenReduction: 40 // ~40% as claimed in README
  }
};

/**
 * Test result tracking
 */
const testResults = {
  passed: 0,
  failed: 0,
  warnings: 0,
  results: []
};

/**
 * TOON format validation helpers
 */
function validateToonFormat(toonOutput, testCase) {
  const issues = [];
  const lines = toonOutput.split('\n');
  
  // Check for expected patterns
  if (testCase.expectedPatterns) {
    for (const pattern of testCase.expectedPatterns) {
      if (!toonOutput.includes(pattern)) {
        issues.push(`Missing expected pattern: "${pattern}"`);
      }
    }
  }
  
  // Validate TOON syntax rules
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Skip empty lines
    if (line.trim() === '') continue;
    
    // Check array format: name[count]{fields}: or name[count]:
    if (line.includes('[') && line.includes(']:')) {
      const arrayMatch = line.match(/^(\w+)\[(\d+)\](\{[^}]*\})?:$/);
      if (!arrayMatch && !line.startsWith(' ')) {
        issues.push(`Line ${i + 1}: Invalid array format: "${line}"`);
      }
    }
    
    // Check data lines (should start with space for array data)
    if (line.startsWith(' ') && !line.includes(':')) {
      // This should be array data
      const trimmed = line.trim();
      if (trimmed && !trimmed.match(/^[\w\s,.-]+$/)) {
        issues.push(`Line ${i + 1}: Suspicious data format: "${line}"`);
      }
    }
    
    // Check simple key-value format: key: value
    if (line.includes(':') && !line.startsWith(' ') && !line.includes('[')) {
      if (!line.match(/^\w+:/)) {
        issues.push(`Line ${i + 1}: Invalid key format: "${line}"`);
      }
    }
  }
  
  return issues;
}

/**
 * Calculate approximate token count (simple heuristic)
 */
function estimateTokens(text) {
  // Rough approximation: ~4 characters per token for English text
  // More accurate tokenization would require actual tokenizer libraries
  return Math.ceil(text.length / 4);
}

/**
 * Run comprehensive tests
 */
async function runComprehensiveTests() {
  console.log("🧪 COMPREHENSIVE TOON CONVERSION TEST SUITE");
  console.log("=" * 60);
  console.log("");
  
  for (const [key, testCase] of Object.entries(TEST_CASES)) {
    console.log(`📋 Testing: ${testCase.name}`);
    console.log("-".repeat(50));
    
    const result = {
      name: testCase.name,
      key: key,
      success: false,
      issues: [],
      warnings: [],
      metrics: {}
    };
    
    try {
      // 1. JSON Validation
      console.log("1️⃣ Validating input JSON...");
      const jsonValidation = JsonValidator.validateJson(JSON.stringify(testCase.data));
      if (!jsonValidation.isValid) {
        result.issues.push(`JSON validation failed: ${jsonValidation.error}`);
        testResults.failed++;
        continue;
      }
      console.log("   ✅ JSON validation passed");
      
      // 2. Suitability Assessment
      console.log("2️⃣ Assessing TOON suitability...");
      const suitability = ToonConverter.isSuitableForToon(testCase.data);
      console.log(`   📊 Suitable: ${suitability.suitable}`);
      if (suitability.reason) console.log(`   ⚠️  Reason: ${suitability.reason}`);
      if (suitability.suggestions) console.log(`   💡 Suggestion: ${suitability.suggestions}`);
      
      // 3. JSON to TOON Conversion
      console.log("3️⃣ Converting JSON to TOON...");
      const conversionResult = ToonConverter.convertJsonToToon(testCase.data);
      
      if (!conversionResult.success) {
        result.issues.push(`Conversion failed: ${conversionResult.error}`);
        testResults.failed++;
        continue;
      }
      
      console.log("   ✅ Conversion successful");
      console.log("   📤 TOON Output:");
      console.log(`\`\`\`\n${conversionResult.data}\n\`\`\``);
      
      // 4. Format Validation
      console.log("4️⃣ Validating TOON format...");
      const formatIssues = validateToonFormat(conversionResult.data, testCase);
      if (formatIssues.length > 0) {
        result.issues.push(...formatIssues);
        result.warnings.push("Format validation issues found");
      } else {
        console.log("   ✅ TOON format validation passed");
      }
      
      // 5. Round-trip Testing
      console.log("5️⃣ Testing round-trip conversion...");
      const backConversion = ToonConverter.convertToonToJson(conversionResult.data);
      
      if (!backConversion.success) {
        result.issues.push(`Round-trip failed: ${backConversion.error}`);
        result.warnings.push("Round-trip conversion failed");
      } else {
        const originalJson = JSON.stringify(testCase.data);
        const roundTripJson = JSON.stringify(JSON.parse(backConversion.data));
        
        if (originalJson === roundTripJson) {
          console.log("   ✅ Round-trip data integrity verified");
          result.metrics.roundTripSuccess = true;
        } else {
          result.issues.push("Round-trip data integrity check failed");
          result.warnings.push("Data modified during round-trip conversion");
          console.log("   ❌ Round-trip data integrity failed");
          console.log(`      Original:  ${originalJson.substring(0, 100)}...`);
          console.log(`      Round-trip: ${roundTripJson.substring(0, 100)}...`);
        }
      }
      
      // 6. Token Efficiency Analysis
      console.log("6️⃣ Analyzing token efficiency...");
      const originalTokens = estimateTokens(JSON.stringify(testCase.data));
      const toonTokens = estimateTokens(conversionResult.data);
      const tokenReduction = ((originalTokens - toonTokens) / originalTokens) * 100;
      
      result.metrics.originalTokens = originalTokens;
      result.metrics.toonTokens = toonTokens;
      result.metrics.tokenReduction = tokenReduction;
      
      console.log(`   📏 Original JSON tokens (est): ${originalTokens}`);
      console.log(`   📏 TOON format tokens (est): ${toonTokens}`);
      console.log(`   📈 Token reduction: ${tokenReduction.toFixed(1)}%`);
      
      // Check expected token reduction
      if (testCase.expectedApproxTokenReduction) {
        const expectedReduction = testCase.expectedApproxTokenReduction;
        if (Math.abs(tokenReduction - expectedReduction) > 10) {
          result.warnings.push(`Token reduction (${tokenReduction.toFixed(1)}%) differs significantly from expected (${expectedReduction}%)`);
        }
      }
      
      // Determine overall success
      if (result.issues.length === 0) {
        result.success = true;
        testResults.passed++;
        console.log("   🎉 Test PASSED");
      } else {
        testResults.failed++;
        console.log("   💥 Test FAILED");
      }
      
      if (result.warnings.length > 0) {
        testResults.warnings++;
      }
      
    } catch (error) {
      result.issues.push(`Unexpected error: ${error.message}`);
      testResults.failed++;
      console.log(`   💥 Test FAILED with error: ${error.message}`);
    }
    
    testResults.results.push(result);
    console.log("");
  }
  
  // Generate summary report
  generateSummaryReport();
}

/**
 * Generate comprehensive test summary report
 */
function generateSummaryReport() {
  console.log("📊 TEST SUMMARY REPORT");
  console.log("=" * 60);
  console.log("");
  
  // Overall statistics
  console.log("📈 OVERALL STATISTICS");
  console.log(`✅ Passed: ${testResults.passed}`);
  console.log(`❌ Failed: ${testResults.failed}`);
  console.log(`⚠️  Warnings: ${testResults.warnings}`);
  console.log(`📊 Success Rate: ${((testResults.passed / (testResults.passed + testResults.failed)) * 100).toFixed(1)}%`);
  console.log("");
  
  // Failed tests details
  if (testResults.failed > 0) {
    console.log("💥 FAILED TESTS");
    testResults.results
      .filter(r => !r.success)
      .forEach(result => {
        console.log(`❌ ${result.name}`);
        result.issues.forEach(issue => console.log(`   • ${issue}`));
        console.log("");
      });
  }
  
  // Warnings summary
  if (testResults.warnings > 0) {
    console.log("⚠️  WARNINGS SUMMARY");
    testResults.results
      .filter(r => r.warnings.length > 0)
      .forEach(result => {
        console.log(`⚠️  ${result.name}`);
        result.warnings.forEach(warning => console.log(`   • ${warning}`));
        console.log("");
      });
  }
  
  // Token efficiency analysis
  console.log("📈 TOKEN EFFICIENCY ANALYSIS");
  const efficiencyResults = testResults.results
    .filter(r => r.metrics.tokenReduction !== undefined)
    .map(r => ({
      name: r.name,
      reduction: r.metrics.tokenReduction,
      originalTokens: r.metrics.originalTokens,
      toonTokens: r.metrics.toonTokens
    }))
    .sort((a, b) => b.reduction - a.reduction);
  
  console.log("Top performers:");
  efficiencyResults.slice(0, 3).forEach((result, index) => {
    console.log(`${index + 1}. ${result.name}: ${result.reduction.toFixed(1)}% reduction`);
    console.log(`   (${result.originalTokens} → ${result.toonTokens} tokens)`);
  });
  
  if (efficiencyResults.length > 3) {
    console.log("\nAll results:");
    efficiencyResults.forEach(result => {
      console.log(`• ${result.name}: ${result.reduction.toFixed(1)}% reduction`);
    });
  }
  
  console.log("");
  
  // Critical issues
  const criticalIssues = testResults.results
    .filter(r => !r.success)
    .flatMap(r => r.issues)
    .filter((issue, index, array) => array.indexOf(issue) === index);
  
  if (criticalIssues.length > 0) {
    console.log("🚨 CRITICAL ISSUES FOUND");
    criticalIssues.forEach(issue => console.log(`• ${issue}`));
    console.log("");
  }
  
  // Recommendations
  console.log("💡 RECOMMENDATIONS");
  
  if (testResults.failed === 0) {
    console.log("✅ All tests passed! TOON implementation appears to be working correctly.");
  } else {
    console.log("❌ Some tests failed. Address critical issues before production use.");
  }
  
  // Performance recommendations
  const avgReduction = efficiencyResults.length > 0 
    ? efficiencyResults.reduce((sum, r) => sum + r.reduction, 0) / efficiencyResults.length
    : 0;
    
  console.log(`📊 Average token reduction: ${avgReduction.toFixed(1)}%`);
  
  if (avgReduction >= 30) {
    console.log("🎉 Excellent token efficiency! TOON format provides significant savings.");
  } else if (avgReduction >= 15) {
    console.log("✅ Good token efficiency. Consider optimizing data structures for better results.");
  } else {
    console.log("⚠️  Low token efficiency. Review data structures - TOON works best with uniform arrays.");
  }
  
  console.log("");
  console.log("📋 NEXT STEPS");
  console.log("1. Review failed tests and fix implementation issues");
  console.log("2. Address format validation warnings");
  console.log("3. Test with real tokenizer libraries for accurate token counts");
  console.log("4. Performance testing with larger datasets");
  console.log("5. Integration testing with frontend components");
  
  // Unresolved questions
  const hasRoundTripIssues = testResults.results.some(r => !r.metrics.roundTripSuccess);
  const hasFormatIssues = testResults.results.some(r => r.issues.some(i => i.includes("format")));
  
  if (hasRoundTripIssues || hasFormatIssues || testResults.failed > 0) {
    console.log("");
    console.log("❓ UNRESOLVED QUESTIONS");
    
    if (hasRoundTripIssues) {
      console.log("• Why do some round-trip conversions fail to preserve data integrity?");
    }
    
    if (hasFormatIssues) {
      console.log("• Are the format validation issues due to library implementation differences?");
    }
    
    if (testResults.failed > 0) {
      console.log("• What is causing the conversion failures and how can they be resolved?");
    }
    
    console.log("• Should token counting be validated with actual tokenizer libraries?");
    console.log("• Are the current encoding options optimal for all data structure types?");
  }
}

// Run the comprehensive test suite
console.log("Starting comprehensive TOON conversion test suite...\n");
runComprehensiveTests().catch(error => {
  console.error("Fatal test suite error:", error);
  process.exit(1);
});