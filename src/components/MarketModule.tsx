import React, { useState, useEffect, useRef } from 'react';
import { WindowChrome } from './WindowChrome';

interface OrderBookRow {
  price: number;
  size: number;
  total: number;
}

export const MarketModule: React.FC = () => {
  const [price, setPrice] = useState<number>(348.50);
  const [direction, setDirection] = useState<'up' | 'down' | 'flat'>('flat');
  const [asks, setAsks] = useState<OrderBookRow[]>([]);
  const [bids, setBids] = useState<OrderBookRow[]>([]);

  const prevPriceRef = useRef<number>(price);

  useEffect(() => {
    // Generate initial order book
    generateOrderBook(price);

    const interval = setInterval(() => {
      setPrice((currentPrice) => {
        const change = (Math.random() - 0.5) * 0.6; // random walk between -0.3 and +0.3
        const nextPrice = Math.max(300, Math.min(400, Number((currentPrice + change).toFixed(2))));
        
        const oldPrice = prevPriceRef.current;
        prevPriceRef.current = nextPrice;

        if (nextPrice > oldPrice) {
          setDirection('up');
        } else if (nextPrice < oldPrice) {
          setDirection('down');
        } else {
          setDirection('flat');
        }

        generateOrderBook(nextPrice);
        return nextPrice;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const generateOrderBook = (centerPrice: number) => {
    const askRows: OrderBookRow[] = [];
    const bidRows: OrderBookRow[] = [];
    
    let cumulativeAsk = 0;
    let cumulativeBid = 0;

    // Generate 5 ask levels (higher than center)
    // Ordered from highest price to lowest price (top to bottom)
    for (let i = 5; i >= 1; i--) {
      const askPrice = Number((centerPrice + i * 0.05).toFixed(2));
      const size = Math.floor(Math.random() * 800) + 100;
      cumulativeAsk += size;
      askRows.push({ price: askPrice, size, total: cumulativeAsk });
    }

    // Generate 5 bid levels (lower than center)
    // Ordered from highest price to lowest price (top to bottom)
    for (let i = 1; i <= 5; i++) {
      const bidPrice = Number((centerPrice - i * 0.05).toFixed(2));
      const size = Math.floor(Math.random() * 800) + 100;
      cumulativeBid += size;
      bidRows.push({ price: bidPrice, size, total: cumulativeBid });
    }

    // Since asks were generated 5 down to 1, askRows has highest price at index 0 and lowest ask at index 4
    // Bids was 1 to 5, so bidRows has highest bid at index 0 and lowest bid at index 4
    setAsks(askRows);
    setBids(bidRows);
  };

  // Find max size to scale depth bars correctly
  const allRows = [...asks, ...bids];
  const maxSize = allRows.reduce((max, r) => (r.size > max ? r.size : max), 1);

  return (
    <WindowChrome title="MARKET" tag="QNTA.FEED" className="span-5" id="module-market">
      <div className="market-content">
        <div className="market-header">
          <span className="market-symbol">QNTA · NSE-SIM</span>
          <span className="market-live">● LIVE</span>
        </div>

        <div className="market-price-container">
          <span className="market-price-label">LAST PRICE</span>
          <span
            className={`market-price-value ${
              direction === 'up'
                ? 'price-up'
                : direction === 'down'
                ? 'price-down'
                : ''
            }`}
          >
            {direction === 'up' ? '▲ ' : direction === 'down' ? '▼ ' : ''}
            {price.toFixed(2)}
          </span>
        </div>

        <div className="order-book" aria-label="Simulated Order Book">
          {/* Asks (Sells) */}
          {asks.map((ask, index) => {
            const widthPct = Math.min(100, (ask.size / maxSize) * 100);
            return (
              <div key={`ask-${index}`} className="ob-row ask">
                <div
                  className="ob-depth-bar"
                  style={{ width: `${widthPct}%` }}
                />
                <span className="ob-price">{ask.price.toFixed(2)}</span>
                <span className="ob-size">{ask.size}</span>
                <span className="ob-total">{ask.total}</span>
              </div>
            );
          })}

          {/* Spread / Midpoint divider */}
          <div
            style={{
              textAlign: 'center',
              borderTop: '1px dashed var(--border-color)',
              borderBottom: '1px dashed var(--border-color)',
              padding: '2px 0',
              margin: '4px 0',
              color: 'var(--text-muted)',
              fontSize: '10px',
            }}
          >
            SPREAD {(asks[4]?.price - bids[0]?.price || 0.1).toFixed(2)}
          </div>

          {/* Bids (Buys) */}
          {bids.map((bid, index) => {
            const widthPct = Math.min(100, (bid.size / maxSize) * 100);
            return (
              <div key={`bid-${index}`} className="ob-row bid">
                <div
                  className="ob-depth-bar"
                  style={{ width: `${widthPct}%` }}
                />
                <span className="ob-price">{bid.price.toFixed(2)}</span>
                <span className="ob-size">{bid.size}</span>
                <span className="ob-total">{bid.total}</span>
              </div>
            );
          })}
        </div>

        <div className="market-footer">
          matching: price-time priority · from QNTA
        </div>
      </div>
    </WindowChrome>
  );
};
