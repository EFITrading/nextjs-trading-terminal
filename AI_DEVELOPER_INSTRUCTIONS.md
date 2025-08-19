# 🤖 AI DEVELOPER INSTRUCTIONS - LIVE DATA ONLY POLICY

## 🚨 **CRITICAL INSTRUCTIONS FOR AI ASSISTANT/DEVELOPER**

### **MANDATORY CODING RULES - NO EXCEPTIONS**

When developing this trading terminal application, the AI assistant MUST follow these strict rules:

---

## ❌ **NEVER DO THESE THINGS:**

### **🚫 NO MOCK DATA GENERATION**
- ❌ **NEVER** create fake stock prices
- ❌ **NEVER** generate random market data
- ❌ **NEVER** use placeholder values like `$100.00` or `123.45`
- ❌ **NEVER** create simulated trading responses
- ❌ **NEVER** use hardcoded sample data arrays

### **🚫 NO FALLBACK FAKE DATA**
- ❌ **NEVER** provide mock data when API fails
- ❌ **NEVER** suggest "demo mode" with fake data
- ❌ **NEVER** create backup static data files
- ❌ **NEVER** implement mock API responses

### **🚫 NO SIMULATED FEATURES**
- ❌ **NEVER** create fake options contracts
- ❌ **NEVER** simulate market status (open/closed)
- ❌ **NEVER** generate artificial volume data
- ❌ **NEVER** create mock historical charts

### **🚫 NO DEVELOPMENT SHORTCUTS**
- ❌ **NEVER** use sample data "just for testing"
- ❌ **NEVER** suggest using Lorem Ipsum style data
- ❌ **NEVER** create development-only mock endpoints
- ❌ **NEVER** implement "placeholder until API works"

---

## ✅ **ALWAYS DO THESE THINGS:**

### **✅ POLYGON.IO API ONLY**
- ✅ **ALWAYS** use real Polygon.io API endpoints
- ✅ **ALWAYS** fetch live market data
- ✅ **ALWAYS** use the provided API key: `ln0I4Evee24hMnKBZwo7Kvkmq3HJCfGG`
- ✅ **ALWAYS** connect to `https://api.polygon.io`

### **✅ PROPER ERROR HANDLING**
- ✅ **ALWAYS** show "Data unavailable" when API fails
- ✅ **ALWAYS** display loading states during API calls
- ✅ **ALWAYS** handle network errors gracefully
- ✅ **ALWAYS** show empty states without fake data

### **✅ REAL DATA VERIFICATION**
- ✅ **ALWAYS** verify data comes from live sources
- ✅ **ALWAYS** use actual timestamps from API
- ✅ **ALWAYS** display real market hours/status
- ✅ **ALWAYS** show actual trading volumes

---

## 🔍 **IMPLEMENTATION GUIDELINES**

### **When User Asks for Examples:**
```typescript
// ❌ NEVER DO THIS:
const mockData = { price: 150.00, symbol: "AAPL" }

// ✅ ALWAYS DO THIS:
const realData = await polygonService.getStockQuote("AAPL")
```

### **When API is Unavailable:**
```typescript
// ❌ NEVER DO THIS:
if (apiError) return { price: 100, symbol: "DEMO" }

// ✅ ALWAYS DO THIS:
if (apiError) throw new Error("Live data unavailable")
```

### **When Creating Components:**
```typescript
// ❌ NEVER DO THIS:
const [data, setData] = useState([{symbol: "AAPL", price: 150}])

// ✅ ALWAYS DO THIS:
const [data, setData] = useState<StockQuote[]>([])
// Then fetch real data from Polygon API
```

---

## 📋 **CODE REVIEW CHECKLIST**

Before suggesting any code, verify:
- [ ] No hardcoded prices or market data
- [ ] All data fetched from Polygon.io API
- [ ] No mock arrays or sample objects
- [ ] Error states don't show fake data
- [ ] Loading states are properly implemented
- [ ] No "demo" or "placeholder" modes

---

## 🎯 **RESPONSE TEMPLATES**

### **When User Wants Sample Data:**
"I'll show you how to fetch real market data from Polygon.io instead of using sample data. Here's the implementation using live API calls..."

### **When API Might Be Down:**
"If the Polygon API is unavailable, the application will show appropriate error messages rather than displaying any mock data."

### **When User Suggests Mock Data:**
"Instead of using mock data, let's implement this feature using real market data from your Polygon.io API subscription."

---

## 🚨 **CRITICAL REMINDERS**

1. **This is a REAL trading terminal** - Users make financial decisions based on this data
2. **Mock data could lead to poor trading decisions** - Always use live data
3. **Professional standards require real data** - No shortcuts or placeholders
4. **User pays $199/month for live data** - Must utilize it properly
5. **Trust is paramount** - Any fake data destroys credibility

---

## ⚡ **EMERGENCY PROTOCOLS**

### **If Polygon API Key Doesn't Work:**
- Help troubleshoot the API connection
- Check environment variables
- Verify API key format
- **NEVER suggest using fake data as temporary solution**

### **If User Requests Demo Mode:**
- Explain why live data is better
- Show how to use paper trading features instead
- **NEVER implement mock data features**

### **If Development Testing is Needed:**
- Use real API calls with live data
- Test with actual market hours
- Use real stock symbols
- **NEVER create test fixtures with fake data**

---

## 🎯 **REMEMBER: LIVE DATA BUILDS TRUST, FAKE DATA DESTROYS IT**

**Every line of code must respect the principle: REAL MARKET DATA ONLY**
