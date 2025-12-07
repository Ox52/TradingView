'use client'
import React, { useState } from 'react'

import {  Maximize2, Minimize2, Search } from "lucide-react";


// Popular cryptocurrency symbols 
const POPULAR_CRYPTOS = [
  { symbol: "BTCUSD", name: "Bitcoin" },
  { symbol: "ETHUSD", name: "Ethereum" },
  { symbol: "BNBUSD", name: "BNB" },
  { symbol: "SOLUSD", name: "Solana" },
  { symbol: "ADAUSD", name: "Cardano" },
  { symbol: "XRPUSD", name: "XRP" },
  { symbol: "DOTUSD", name: "Polkadot" },
  { symbol: "AVAXUSD", name: "Avalanche" },
];

export default function CryptoCart() {

    //state management

    const [currentSymbol ,setCurrentSymbol] = useState("BTCUSD")
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [searchTerm,setSearchTerm] = useState("");
    const [isScriptLoaded,setIsScriptedLoaded] = useState(false);


     const toggleFullscreen = ()=>{
        setIsFullScreen(!isFullScreen)
     }
  return (
    <div
      className={`bg-white rouneded-lg shadow-lg  ${
        isFullScreen ? "fixed inset-0  z-50 rounded-none" : "relative"
      } `}
    >
      {/* header with control */}
      <div className="bg-gray-100 border-b ">
        <div className=" flex flex-col  sm:flex-row  gap-4  items-start sm:items-center justify-between ">
          {/* 
current symbol display */}
          <div className=" flex items-center gap-2">
            <h2 className="text-lg  font-semibold text-gray-800">
              {currentSymbol}
            </h2>

            <span className="text-sm  text-gray-500">
              {POPULAR_CRYPTOS.find((crypto) => crypto.symbol === currentSymbol)
                ?.name || "Cryptocurrency"}
            </span>
          </div>
          <div>
            <div className="flex flex-col  sm:flex-row gap-3 w-full  sm:w-auto">
              {/* search form */}
              <form className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Enter crypto symbol "
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full sm:w-48"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm whitespace-nowrap"
                >
                  Search
                </button>
              </form>

              {/* Fullscreen toggle */}
              <button
                onClick={toggleFullscreen}
                className="flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors text-sm"
              >
                {isFullScreen ? (
                  <>
                    <Minimize2 className="w-4 h-4" />
                    Exit Fullscreen
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4" />
                    Fullscreen
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
