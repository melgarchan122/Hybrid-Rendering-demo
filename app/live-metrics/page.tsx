export const dynamic = "force-dynamic";

interface CoinDeskPrice {
  rate: string;
  rate_float: number;
  code: string;
}

interface CoinDeskAPIResponse {
  time: {
    updated: string;
    updatedISO: string;
  };
  bpi: {
    USD: CoinDeskPrice;
    GBP: CoinDeskPrice;
    EUR: CoinDeskPrice;
  };
}

async function getBitcoinPrice(): Promise<CoinDeskAPIResponse | null> {
  try {
    const response = await fetch(
      "https://api.coindesk.com/v1/bpi/currentprice.json",
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: CoinDeskAPIResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Bitcoin price:", error);
    return null;
  }
}

export default async function LiveMetricsPage() {
  const bitcoinData = await getBitcoinPrice();
  const serverTime = new Date().toISOString();
  const requestId = Math.random().toString(36).substring(7);

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <a
            href="/"
            className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-2"
          >
            ← Back to Home
          </a>
        </div>

        <div className="bg-purple-900/50 rounded-lg shadow-md p-6 mb-8 border-l-4 border-purple-500">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">📊 Live Metrics</h1>
              <p className="text-gray-300">
                🔄 Server-Side Rendering (SSR) - Fresh data on EVERY request
              </p>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold">
                SSR
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            ₿ Bitcoin Price Index
            <span className="text-sm bg-yellow-600 text-yellow-100 px-2 py-1 rounded">
              Live API
            </span>
          </h2>

          {bitcoinData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">USD</p>
                  <p className="text-2xl font-bold text-green-400">
                    ${bitcoinData.bpi.USD.rate}
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">GBP</p>
                  <p className="text-2xl font-bold text-blue-400">
                    £{bitcoinData.bpi.GBP.rate}
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">EUR</p>
                  <p className="text-2xl font-bold text-yellow-400">
                    €{bitcoinData.bpi.EUR.rate}
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-400 text-center">
                Last updated (API): {bitcoinData.time.updated}
              </p>
            </div>
          ) : (
            <div className="bg-yellow-900/50 border border-yellow-500 rounded-lg p-4 text-center">
              <p className="text-yellow-300">
                ⚠️ Using demo data - API temporarily unavailable
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">USD</p>
                  <p className="text-2xl font-bold text-green-400">
                    $67,234.50
                  </p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">GBP</p>
                  <p className="text-2xl font-bold text-blue-400">£53,120.00</p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4 text-center">
                  <p className="text-gray-400 text-sm">EUR</p>
                  <p className="text-2xl font-bold text-yellow-400">
                    €62,450.00
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold mb-3">🔄 SSR Information</h3>
          <div className="space-y-2 text-sm text-gray-300">
            <p>
              📅 Server Time:{" "}
              <span className="text-green-400">{serverTime}</span>
            </p>
            <p>
              🆔 Request ID:{" "}
              <span className="text-yellow-400">{requestId}</span>
            </p>
            <p>⚙️ Rendering: Server-Side (on every request)</p>
            <p>🌐 External API: CoinDesk Bitcoin Price Index</p>
            <p className="text-xs text-gray-400 mt-2">
              *This page re-renders on the server for EVERY visit, ensuring
              fresh data
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
