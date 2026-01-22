import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet, CreditCard, PieChart } from 'lucide-react';

const App = () => {
    const [accounts] = useState([
        { id: 1, name: 'Checking Account', balance: 5420.50, type: 'checking', change: +120.30 },
        { id: 2, name: 'Savings Account', balance: 12500.00, type: 'savings', change: +450.00 },
        { id: 3, name: 'Credit Card', balance: -1250.75, type: 'credit', change: -85.20 }
    ]);

    const [transactions] = useState([
        { id: 1, description: 'Salary Deposit', amount: +3500, date: 'Today', category: 'Income' },
        { id: 2, description: 'Grocery Store', amount: -125.50, date: 'Yesterday', category: 'Food' },
        { id: 3, description: 'Electric Bill', amount: -85.20, date: '2 days ago', category: 'Utilities' }
    ]);

    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900/20 to-gray-900 p-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/50">
                            <DollarSign className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white">FINANCE.IO</h1>
                            <p className="text-green-400 text-sm">Personal Finance Dashboard</p>
                        </div>
                    </div>
                </header>

                <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl p-8 border border-green-500/30 shadow-2xl mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm mb-2">Total Balance</p>
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                                ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </h2>
                        </div>
                        <div className="flex items-center gap-2 text-green-400">
                            <TrendingUp className="w-6 h-6" />
                            <span className="text-2xl font-bold">+$485.10</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {accounts.map(account => (
                        <div key={account.id} className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
                            <div className="flex items-center gap-3 mb-4">
                                <Wallet className="w-6 h-6 text-cyan-400" />
                                <p className="text-gray-400 text-sm">{account.name}</p>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </h3>
                            <div className={`flex items-center gap-1 text-sm ${account.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {account.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                {account.change >= 0 ? '+' : ''}${Math.abs(account.change).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden">
                    <div className="p-6 border-b border-gray-700/50">
                        <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
                    </div>
                    <div className="divide-y divide-gray-700/30">
                        {transactions.map(tx => (
                            <div key={tx.id} className="p-6 hover:bg-gray-700/20 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-white font-medium">{tx.description}</p>
                                        <p className="text-gray-400 text-sm">{tx.date} • {tx.category}</p>
                                    </div>
                                    <div className={`text-lg font-bold ${tx.amount >= 0 ? 'text-green-400' : 'text-white'}`}>
                                        {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
