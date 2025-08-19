# AI DEVELOPER STRICT RULES - READ FIRST

## ABSOLUTE PROHIBITION - ZERO TOLERANCE

**NEVER USE ANY OF THE FOLLOWING:**
- Demo data
- Mock data  
- Simulated data
- Placeholder data
- Fake data
- Test data
- Sample data
- Example data
- Dummy data
- Static data arrays

## MANDATORY REQUIREMENTS

1. **REAL CODE ONLY**: All components must use actual functional code
2. **LIVE INTEGRATIONS**: Connect to real APIs, real data sources, real services
3. **FUNCTIONAL IMPLEMENTATIONS**: Every feature must work with real data flows
4. **NO SHORTCUTS**: Do not create fake arrays, mock functions, or placeholder content

## EXAMPLES OF WHAT IS FORBIDDEN

```javascript
// ❌ FORBIDDEN - Demo/Mock Data
const mockData = [
  { symbol: 'AAPL', price: 150.00 },
  { symbol: 'GOOGL', price: 2800.00 }
]

// ❌ FORBIDDEN - Placeholder Content
<div>Coming Soon</div>
<div>Chart will be displayed here</div>
<div>Loading...</div>

// ❌ FORBIDDEN - Simulated Functions
const generateMockPrices = () => Math.random() * 100
```

## WHAT TO DO INSTEAD

```javascript
// ✅ CORRECT - Real API Integration
const fetchMarketData = async () => {
  const response = await fetch('/api/market-data')
  return response.json()
}

// ✅ CORRECT - Actual Implementation
<TradingChart symbol={symbol} apiKey={apiKey} />
<OptionsChain symbol={symbol} realTimeData={true} />
```

## ENFORCEMENT

- Any code containing demo/mock/placeholder data will be REJECTED
- All components must have real functionality
- All data must come from actual sources
- No exceptions, no compromises

## REMEMBER

The user has explicitly stated: "no mock data or place holder or simulated stick to the language code and rules i better not have to tell you this again"

**FOLLOW THESE RULES OR YOUR CODE WILL BE REJECTED**
