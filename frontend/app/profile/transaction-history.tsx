import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock transaction data
const mockTransactions = [
  {
    id: '1',
    type: 'property_sale',
    amount: 350000,
    fee: -3500,
    netAmount: 346500,
    status: 'completed',
    date: '2024-01-20',
    propertyTitle: 'Modern Family House',
    buyerName: 'John Smith',
    description: 'Property sale commission',
  },
  {
    id: '2',
    type: 'vip_upgrade',
    amount: -50,
    fee: 0,
    netAmount: -50,
    status: 'completed',
    date: '2024-01-18',
    propertyTitle: 'Luxury Downtown Apartment',
    description: 'VIP listing upgrade for 30 days',
  },
  {
    id: '3',
    type: 'rental_income',
    amount: 1800,
    fee: -90,
    netAmount: 1710,
    status: 'completed',
    date: '2024-01-15',
    propertyTitle: 'Downtown Studio',
    tenantName: 'Sarah Wilson',
    description: 'Monthly rental payment',
  },
  {
    id: '4',
    type: 'account_topup',
    amount: 200,
    fee: 0,
    netAmount: 200,
    status: 'completed',
    date: '2024-01-12',
    description: 'Account balance top-up',
    paymentMethod: 'Credit Card ****1234',
  },
  {
    id: '5',
    type: 'property_sale',
    amount: 280000,
    fee: -2800,
    netAmount: 277200,
    status: 'completed',
    date: '2024-01-10',
    propertyTitle: 'Cozy Family Home',
    buyerName: 'Michael Davis',
    description: 'Property sale commission',
  },
  {
    id: '6',
    type: 'vip_upgrade',
    amount: -50,
    fee: 0,
    netAmount: -50,
    status: 'completed',
    date: '2024-01-08',
    propertyTitle: 'Modern Family House',
    description: 'VIP listing upgrade for 30 days',
  },
  {
    id: '7',
    type: 'withdrawal',
    amount: -15000,
    fee: -75,
    netAmount: -15075,
    status: 'pending',
    date: '2024-01-05',
    description: 'Bank withdrawal',
    bankAccount: 'Bank Account ****5678',
  },
  {
    id: '8',
    type: 'rental_income',
    amount: 1800,
    fee: -90,
    netAmount: 1710,
    status: 'completed',
    date: '2024-01-01',
    propertyTitle: 'Downtown Studio',
    tenantName: 'Sarah Wilson',
    description: 'Monthly rental payment',
  },
];

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [filter, setFilter] = useState('all'); // all, income, expense, pending

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'property_sale':
        return 'home';
      case 'rental_income':
        return 'calendar';
      case 'vip_upgrade':
        return 'diamond';
      case 'account_topup':
        return 'add-circle';
      case 'withdrawal':
        return 'remove-circle';
      default:
        return 'swap-horizontal';
    }
  };

  const getTransactionColor = (type: string, status: string) => {
    if (status === 'pending') return '#F59E0B';
    
    switch (type) {
      case 'property_sale':
      case 'rental_income':
      case 'account_topup':
        return '#10B981';
      case 'vip_upgrade':
      case 'withdrawal':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'failed':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const formatAmount = (amount: number) => {
    const sign = amount >= 0 ? '+' : '';
    return `${sign}$${Math.abs(amount).toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const filteredTransactions = transactions.filter(transaction => {
    switch (filter) {
      case 'income':
        return transaction.netAmount > 0;
      case 'expense':
        return transaction.netAmount < 0;
      case 'pending':
        return transaction.status === 'pending';
      default:
        return true;
    }
  });

  const totalIncome = transactions
    .filter(t => t.netAmount > 0 && t.status === 'completed')
    .reduce((sum, t) => sum + t.netAmount, 0);

  const totalExpenses = transactions
    .filter(t => t.netAmount < 0 && t.status === 'completed')
    .reduce((sum, t) => sum + Math.abs(t.netAmount), 0);

  const pendingAmount = transactions
    .filter(t => t.status === 'pending')
    .reduce((sum, t) => sum + t.netAmount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction History</Text>
        <TouchableOpacity>
          <Ionicons name="download-outline" size={24} color="#6B46C1" />
        </TouchableOpacity>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="trending-up" size={20} color="#10B981" />
            <Text style={styles.summaryLabel}>Total Income</Text>
          </View>
          <Text style={styles.summaryAmount}>+${totalIncome.toLocaleString()}</Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="trending-down" size={20} color="#EF4444" />
            <Text style={styles.summaryLabel}>Total Expenses</Text>
          </View>
          <Text style={[styles.summaryAmount, { color: '#EF4444' }]}>
            -${totalExpenses.toLocaleString()}
          </Text>
        </View>

        {pendingAmount !== 0 && (
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Ionicons name="time-outline" size={20} color="#F59E0B" />
              <Text style={styles.summaryLabel}>Pending</Text>
            </View>
            <Text style={[styles.summaryAmount, { color: '#F59E0B' }]}>
              {formatAmount(pendingAmount)}
            </Text>
          </View>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'all' && styles.activeFilterTab]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>
            All
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'income' && styles.activeFilterTab]}
          onPress={() => setFilter('income')}
        >
          <Text style={[styles.filterText, filter === 'income' && styles.activeFilterText]}>
            Income
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'expense' && styles.activeFilterTab]}
          onPress={() => setFilter('expense')}
        >
          <Text style={[styles.filterText, filter === 'expense' && styles.activeFilterText]}>
            Expenses
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.filterTab, filter === 'pending' && styles.activeFilterTab]}
          onPress={() => setFilter('pending')}
        >
          <Text style={[styles.filterText, filter === 'pending' && styles.activeFilterText]}>
            Pending
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transactions List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredTransactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionLeft}>
              <View style={[
                styles.transactionIcon,
                { backgroundColor: `${getTransactionColor(transaction.type, transaction.status)}20` }
              ]}>
                <Ionicons 
                  name={getTransactionIcon(transaction.type) as any} 
                  size={20} 
                  color={getTransactionColor(transaction.type, transaction.status)} 
                />
              </View>
              
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{transaction.description}</Text>
                {transaction.propertyTitle && (
                  <Text style={styles.transactionSubtitle}>{transaction.propertyTitle}</Text>
                )}
                {transaction.buyerName && (
                  <Text style={styles.transactionSubtitle}>Buyer: {transaction.buyerName}</Text>
                )}
                {transaction.tenantName && (
                  <Text style={styles.transactionSubtitle}>Tenant: {transaction.tenantName}</Text>
                )}
                {transaction.paymentMethod && (
                  <Text style={styles.transactionSubtitle}>{transaction.paymentMethod}</Text>
                )}
                {transaction.bankAccount && (
                  <Text style={styles.transactionSubtitle}>{transaction.bankAccount}</Text>
                )}
                <Text style={styles.transactionDate}>{formatDate(transaction.date)}</Text>
              </View>
            </View>

            <View style={styles.transactionRight}>
              <Text style={[
                styles.transactionAmount,
                { color: getTransactionColor(transaction.type, transaction.status) }
              ]}>
                {formatAmount(transaction.netAmount)}
              </Text>
              
              {transaction.fee !== 0 && (
                <Text style={styles.feeText}>
                  Fee: ${Math.abs(transaction.fee).toLocaleString()}
                </Text>
              )}
              
              <View style={[
                styles.statusBadge,
                { backgroundColor: `${getStatusColor(transaction.status)}20` }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: getStatusColor(transaction.status) }
                ]}>
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  activeFilterTab: {
    backgroundColor: '#6B46C1',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  transactionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  feeText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
});