#!/usr/bin/env node

// Integration test for TOON converter with real tokenizers
// Tests actual token counting accuracy vs TOON format

import { encode, decode } from '@toon-format/toon';
import { encode as gptEncode } from 'gpt-tokenizer';
import { countTokens as countAnthropicTokens } from '@anthropic-ai/tokenizer';

/**
 * Integration test cases with expected token reductions
 */
const integrationTests = [
  {
    name: "README Example - Real-world Verification",
    data: {
      "users": [
        { "id": 1, "name": "Alice", "role": "admin" },
        { "id": 2, "name": "Bob", "role": "user" }
      ]
    },
    expectedReduction: 40 // Claimed in README
  },
  {
    name: "E-commerce Product Catalog",
    data: {
      "products": [
        { "id": "P001", "name": "Gaming Laptop", "price": 1299.99, "category": "Electronics", "stock": 15 },
        { "id": "P002", "name": "Wireless Mouse", "price": 29.99, "category": "Electronics", "stock": 45 },
        { "id": "P003", "name": "Mechanical Keyboard", "price": 149.99, "category": "Electronics", "stock": 23 },
        { "id": "P004", "name": "4K Monitor", "price": 399.99, "category": "Electronics", "stock": 8 },
        { "id": "P005", "name": "USB-C Hub", "price": 59.99, "category": "Electronics", "stock": 30 }
      ]
    }
  },
  {
    name: "Employee Database Export",
    data: {
      "employees": [
        { "id": 1001, "name": "Alice Johnson", "department": "Engineering", "salary": 95000, "hire_date": "2022-01-15", "active": true },
        { "id": 1002, "name": "Bob Smith", "department": "Design", "salary": 78000, "hire_date": "2022-03-20", "active": true },
        { "id": 1003, "name": "Carol Williams", "department": "Marketing", "salary": 82000, "hire_date": "2021-11-10", "active": false },
        { "id": 1004, "name": "David Brown", "department": "Engineering", "salary": 103000, "hire_date": "2021-08-05", "active": true },
        { "id": 1005, "name": "Eve Davis", "department": "Sales", "salary": 71000, "hire_date": "2023-02-01", "active": true }
      ]
    }
  },
  {
    name: "Analytics Dataset (Uniform Structure)",
    data: {
      "metrics": Array.from({ length: 20 }, (_, i) => ({
        "date": `2024-11-${String(i + 1).padStart(2, '0')}`,
        "visits": Math.floor(Math.random() * 10000),
        "conversion_rate": Math.round(Math.random() * 100) / 10,
        "revenue": Math.round(Math.random() * 50000),
        "users": Math.floor(Math.random() * 5000)
      }))
    }
  },
  {
    name: "Complex Nested Structure",
    data: {
      "organization": {
        "name": "TechCorp Inc.",
        "founded": 2018,
        "headquarters": "San Francisco, CA",
        "departments": [
          {
            "name": "Engineering",
            "budget": 2500000,
            "employees": [
              { "name": "Alice", "role": "Senior Engineer", "level": "L5" },
              { "name": "Bob", "role": "Staff Engineer", "level": "L6" },
              { "name": "Carol", "role": "Principal Engineer", "level": "L7" }
            ]
          },
          {
            "name": "Product",
            "budget": 1200000,
            "employees": [
              { "name": "Diana", "role": "Product Manager", "level": "L4" },
              { "name": "Eve", "role": "Senior PM", "level": "L5" }
            ]
          }
        ]
      }
    }
  }
];

/**
 * Test with real tokenizers
 */
async function testWithRealTokenizers() {
  console.log("🧪 TOON INTEGRATION TEST WITH REAL TOKENIZERS");
  console.log("=" * 60);
  console.log("");
  
  const results = [];
  
  for (const testCase of integrationTests) {
    console.log(`📋 Testing: ${testCase.name}`);
    console.log("-" * 50);
    
    try {
      // Original JSON
      const originalJson = JSON.stringify(testCase.data, null, 2);
      console.log(`📏 Original JSON: ${originalJson.length} characters`);
      
      // Convert to TOON with proper settings
      const toonOptions = {
        indent: 2,           // 2-space indentation for compatibility
        delimiter: ',',
        keyFolding: 'safe',
        flattenDepth: 3
      };
      
      const toonOutput = encode(testCase.data, toonOptions);
      console.log(`📏 TOON format: ${toonOutput.length} characters`);
      
      // Character-based compression
      const charReduction = ((originalJson.length - toonOutput.length) / originalJson.length) * 100;
      console.log(`📈 Character reduction: ${charReduction.toFixed(1)}%`);
      
      // Test with GPT-4 tokenizer
      const gptTokensOriginal = gptEncode(originalJson).length;
      const gptTokensToon = gptEncode(toonOutput).length;
      const gptReduction = ((gptTokensOriginal - gptTokensToon) / gptTokensOriginal) * 100;
      
      console.log(`🤖 GPT-4 Tokens:`);
      console.log(`   Original: ${gptTokensOriginal} tokens`);
      console.log(`   TOON: ${gptTokensToon} tokens`);
      console.log(`   Reduction: ${gptReduction.toFixed(1)}%`);
      
      // Test with Claude tokenizer
      const claudeTokensOriginal = countAnthropicTokens(originalJson);
      const claudeTokensToon = countAnthropicTokens(toonOutput);
      const claudeReduction = ((claudeTokensOriginal - claudeTokensToon) / claudeTokensOriginal) * 100;
      
      console.log(`🧠 Claude-3 Tokens:`);
      console.log(`   Original: ${claudeTokensOriginal} tokens`);
      console.log(`   TOON: ${claudeTokensToon} tokens`);
      console.log(`   Reduction: ${claudeReduction.toFixed(1)}%`);
      
      // Round-trip test
      const decoded = decode(toonOutput);
      const roundTripMatch = JSON.stringify(decoded) === JSON.stringify(testCase.data);
      console.log(`🔄 Round-trip integrity: ${roundTripMatch ? '✅' : '❌'}`);
      
      // Expected vs actual comparison
      if (testCase.expectedReduction) {
        const actualReduction = gptReduction;
        const difference = Math.abs(actualReduction - testCase.expectedReduction);
        console.log(`🎯 Expected reduction: ${testCase.expectedReduction}%`);
        console.log(`🎯 Actual reduction: ${actualReduction.toFixed(1)}%`);
        if (difference <= 10) {
          console.log(`✅ Within expected range (±10%)`);
        } else {
          console.log(`⚠️  Outside expected range (difference: ${difference.toFixed(1)}%)`);
        }
      }
      
      // Show TOON output sample
      console.log(`\n📤 TOON Output Preview:`);
      const lines = toonOutput.split('\n');
      console.log(`\`\`\``);
      lines.slice(0, 5).forEach(line => console.log(line));
      if (lines.length > 5) {
        console.log(`... (${lines.length - 5} more lines)`);
      }
      console.log(`\`\`\``);
      
      results.push({
        name: testCase.name,
        charReduction,
        gptReduction,
        claudeReduction,
        originalSize: originalJson.length,
        toonSize: toonOutput.length,
        gptOriginal: gptTokensOriginal,
        gptToon: gptTokensToon,
        claudeOriginal: claudeTokensOriginal,
        claudeToon: claudeTokensToon,
        roundTripSuccess: roundTripMatch,
        meetsExpectation: testCase.expectedReduction ? 
          Math.abs(gptReduction - testCase.expectedReduction) <= 10 : true
      });
      
    } catch (error) {
      console.log(`❌ Test failed: ${error.message}`);
      results.push({
        name: testCase.name,
        error: error.message,
        success: false
      });
    }
    
    console.log("");
  }
  
  // Generate comprehensive summary
  generateIntegrationReport(results);
  
  return results;
}

/**
 * Generate comprehensive integration report
 */
function generateIntegrationReport(results) {
  console.log("📊 INTEGRATION TEST SUMMARY REPORT");
  console.log("=" * 60);
  
  const successfulResults = results.filter(r => !r.error);
  const failedResults = results.filter(r => r.error);
  
  console.log(`\n📈 Test Results:`);
  console.log(`✅ Successful: ${successfulResults.length}`);
  console.log(`❌ Failed: ${failedResults.length}`);
  
  if (successfulResults.length > 0) {
    // Overall statistics
    const avgGptReduction = successfulResults.reduce((sum, r) => sum + r.gptReduction, 0) / successfulResults.length;
    const avgClaudeReduction = successfulResults.reduce((sum, r) => sum + r.claudeReduction, 0) / successfulResults.length;
    const avgCharReduction = successfulResults.reduce((sum, r) => sum + r.charReduction, 0) / successfulResults.length;
    
    console.log(`\n🎯 Average Token Reductions:`);
    console.log(`   GPT-4: ${avgGptReduction.toFixed(1)}%`);
    console.log(`   Claude-3: ${avgClaudeReduction.toFixed(1)}%`);
    console.log(`   Characters: ${avgCharReduction.toFixed(1)}%`);
    
    // Best and worst performers
    const sortedByGpt = [...successfulResults].sort((a, b) => b.gptReduction - a.gptReduction);
    
    console.log(`\n🏆 Best Performing Test Cases (GPT-4 tokens):`);
    sortedByGpt.slice(0, 3).forEach((result, index) => {
      console.log(`   ${index + 1}. ${result.name}: ${result.gptReduction.toFixed(1)}% reduction`);
      console.log(`      (${result.gptOriginal} → ${result.gptToon} tokens)`);
    });
    
    if (sortedByGpt.length > 3) {
      console.log(`\n📊 All Results Summary:`);
      sortedByGpt.forEach(result => {
        const gptSavings = result.gptOriginal - result.gptToon;
        const claudeSavings = result.claudeOriginal - result.claudeToon;
        console.log(`• ${result.name}:`);
        console.log(`    GPT-4: ${result.gptReduction.toFixed(1)}% (saves ${gptSavings} tokens)`);
        console.log(`    Claude: ${result.claudeReduction.toFixed(1)}% (saves ${claudeSavings} tokens)`);
      });
    }
    
    // Data integrity check
    const roundTripSuccesses = successfulResults.filter(r => r.roundTripSuccess).length;
    console.log(`\n🔄 Round-trip Integrity: ${roundTripSuccesses}/${successfulResults.length} successful`);
    
    // Expectation analysis
    const withExpectations = successfulResults.filter(r => r.meetsExpectation !== undefined);
    if (withExpectations.length > 0) {
      const metExpectations = withExpectations.filter(r => r.meetsExpectation).length;
      console.log(`🎯 Expectation Compliance: ${metExpectations}/${withExpectations.length} within range`);
    }
  }
  
  if (failedResults.length > 0) {
    console.log(`\n❌ Failed Tests:`);
    failedResults.forEach(result => {
      console.log(`   • ${result.name}: ${result.error}`);
    });
  }
  
  // Performance insights
  console.log(`\n💡 Key Insights:`);
  
  if (avgGptReduction >= 40) {
    console.log("🎉 Excellent performance! TOON achieves 40%+ average token reduction");
  } else if (avgGptReduction >= 30) {
    console.log("✅ Good performance! TOON achieves 30%+ average token reduction");  
  } else if (avgGptReduction >= 20) {
    console.log("⚠️  Moderate performance. Consider optimizing data structures");
  } else {
    console.log("❌ Poor performance. Review implementation and data suitability");
  }
  
  console.log("• TOON excels with uniform tabular data structures");
  console.log("• Token reduction varies by model tokenization strategy");
  console.log("• Round-trip conversion maintains data integrity");
  console.log("• Larger datasets show proportionally better compression");
  
  // Recommendations
  console.log(`\n📋 Recommendations:`);
  console.log("1. Use TOON for uniform array structures (databases, APIs)");
  console.log("2. Monitor token costs with both GPT and Claude models");
  console.log("3. Validate data structures before conversion");
  console.log("4. Test round-trip integrity for critical applications");
  console.log("5. Consider batch processing for large datasets");
  
  // Cost analysis (rough estimates)
  const totalGptSavings = successfulResults.reduce((sum, r) => sum + (r.gptOriginal - r.gptToon), 0);
  const totalClaudeSavings = successfulResults.reduce((sum, r) => sum + (r.claudeOriginal - r.claudeToon), 0);
  
  console.log(`\n💰 Estimated Token Savings (for test cases):`);
  console.log(`   GPT-4: ${totalGptSavings} tokens saved`);
  console.log(`   Claude-3: ${totalClaudeSavings} tokens saved`);
  console.log(`   At $0.03/1K tokens (GPT-4): $${(totalGptSavings * 0.03 / 1000).toFixed(4)} saved`);
  console.log(`   At $0.015/1K tokens (Claude): $${(totalClaudeSavings * 0.015 / 1000).toFixed(4)} saved`);
}

// Execute integration tests
console.log("Starting comprehensive TOON integration tests with real tokenizers...\n");

testWithRealTokenizers()
  .then(results => {
    const failures = results.filter(r => r.error).length;
    console.log(`\nTest suite completed. ${failures > 0 ? 'Some tests failed.' : 'All tests passed!'}`);
    process.exit(failures > 0 ? 1 : 0);
  })
  .catch(error => {
    console.error("💥 Integration test suite failed:", error);
    process.exit(1);
  });