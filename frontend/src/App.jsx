import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Globe, DollarSign, TrendingUp, Shield, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8011'

function App() {
  const [transactions, setTransactions] = useState([])
  const [paymentStats, setPaymentStats] = useState(null)
  const [currencies, setCurrencies] = useState([])
  const [sending, setSending] = useState(false)

  useEffect(() => {
    fetchTransactions()
    fetchPaymentStats()
    fetchCurrencies()
  }, [])

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API_URL}/transactions`)
      setTransactions(response.data)
    } catch (error) {
      console.error('Failed to fetch transactions:', error)
    }
  }

  const fetchPaymentStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`)
      setPaymentStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const fetchCurrencies = async () => {
    try {
      const response = await axios.get(`${API_URL}/currencies`)
      setCurrencies(response.data)
    } catch (error) {
      console.error('Failed to fetch currencies:', error)
    }
  }

  const sendPayment = async () => {
    setSending(true)
    try {
      await axios.post(`${API_URL}/transfer`, {
        amount: 1000,
        from_currency: 'USD',
        to_currency: 'EUR',
        recipient: 'DE89370400440532013000'
      })
      fetchTransactions()
      fetchPaymentStats()
    } catch (error) {
      console.error('Payment failed:', error)
    } finally {
      setSending(false)
    }
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

  const volumeData = [
    { month: 'Jan', volume: 12000000 },
    { month: 'Feb', volume: 15000000 },
    { month: 'Mar', volume: 18000000 },
    { month: 'Apr', volume: 22000000 },
    { month: 'May', volume: 28000000 },
    { month: 'Jun', volume: 35000000 }
  ]

  const currencyData = [
    { name: 'USD', value: 45 },
    { name: 'EUR', value: 25 },
    { name: 'GBP', value: 15 },
    { name: 'JPY', value: 10 },
    { name: 'Other', value: 5 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-emerald-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-emerald-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              NexusPay
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>Cross-Border Gateway</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Total Volume</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">${(paymentStats?.total_volume || 0).toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Transactions</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">{(paymentStats?.total_transactions || 0).toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">Avg Settlement</span>
            </div>
            <p className="text-3xl font-bold text-green-400">{paymentStats?.avg_settlement || 0}s</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Success Rate</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{paymentStats?.success_rate || 0}%</p>
          </div>
        </motion.div>

        {/* Send Payment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-emerald-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-emerald-400">Send Cross-Border Payment</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-gray-400 mb-2 block">Amount</label>
              <input type="number" defaultValue="1000" className="w-full bg-[#0a0a0f] border border-emerald-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/60" />
            </div>
            <div>
              <label className="text-gray-400 mb-2 block">From Currency</label>
              <select className="w-full bg-[#0a0a0f] border border-emerald-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/60">
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
                <option>JPY</option>
              </select>
            </div>
            <div>
              <label className="text-gray-400 mb-2 block">To Currency</label>
              <select className="w-full bg-[#0a0a0f] border border-emerald-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500/60">
                <option>EUR</option>
                <option>USD</option>
                <option>GBP</option>
                <option>JPY</option>
              </select>
            </div>
          </div>
          <button
            onClick={sendPayment}
            disabled={sending}
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {sending ? (
              <>
                <Clock className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <DollarSign className="w-5 h-5" />
                Send Payment
              </>
            )}
          </button>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-emerald-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-emerald-400">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.map((tx) => (
              <motion.div
                key={tx.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-emerald-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="w-5 h-5 text-emerald-400" />
                      <span className="font-semibold">{tx.from} → {tx.to}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${tx.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{tx.amount} {tx.currency} • {tx.fee} fee</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">Settlement</p>
                    <p className="text-2xl font-bold text-emerald-400">{tx.settlement_time}s</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Volume Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-emerald-500/20 rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-emerald-400">Transaction Volume</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                <XAxis dataKey="month" stroke="#4a5568" />
                <YAxis stroke="#4a5568" />
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #10b981' }} />
                <Area type="monotone" dataKey="volume" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-emerald-500/20 rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-emerald-400">Currency Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={currencyData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #10b981' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
