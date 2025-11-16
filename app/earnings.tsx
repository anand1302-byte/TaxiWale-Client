import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function Earnings() {
  const { colors } = useTheme();
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('daily');

  const earningsData = {
    daily: { total: 2850, commission: 285, net: 2565, trips: 8 },
    weekly: { total: 18500, commission: 1850, net: 16650, trips: 45 },
    monthly: { total: 75000, commission: 7500, net: 67500, trips: 180 }
  };

  const paymentHistory = [
    { id: '1', date: '2024-01-15', amount: 2850, status: 'Paid', type: 'Daily Earnings' },
    { id: '2', date: '2024-01-14', amount: 3200, status: 'Paid', type: 'Daily Earnings' },
    { id: '3', date: '2024-01-13', amount: 2100, status: 'Pending', type: 'Daily Earnings' },
    { id: '4', date: '2024-01-12', amount: 2950, status: 'Paid', type: 'Daily Earnings' }
  ];

  const pendingPayments = [
    { id: '1', amount: 2100, dueDate: '2024-01-16', reason: 'Processing' },
    { id: '2', amount: 850, dueDate: '2024-01-17', reason: 'Bank Verification' }
  ];

  const currentData = earningsData[selectedPeriod];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text }}>Earnings Dashboard</Text>
      </View>

      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Period Selector */}
        <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 12, padding: 4, marginBottom: 20 }}>
          {['daily', 'weekly', 'monthly'].map((period) => (
            <TouchableOpacity
              key={period}
              style={{
                flex: 1,
                paddingVertical: 10,
                borderRadius: 8,
                backgroundColor: selectedPeriod === period ? colors.primary : 'transparent'
              }}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={{
                textAlign: 'center',
                fontWeight: '600',
                color: selectedPeriod === period ? 'white' : colors.text,
                textTransform: 'capitalize'
              }}>{period}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Earnings Summary */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
          <View style={{ flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: 4 }}>Total Earnings</Text>
            <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '700' }}>₹{currentData.total}</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 16 }}>
            <Text style={{ color: colors.textSecondary, fontSize: 14, marginBottom: 4 }}>Net Earnings</Text>
            <Text style={{ color: '#10B981', fontSize: 20, fontWeight: '700' }}>₹{currentData.net}</Text>
          </View>
        </View>

        {/* Commission Breakdown */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Commission Breakdown</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={{ color: colors.textSecondary }}>Platform Commission (10%)</Text>
            <Text style={{ color: colors.text, fontWeight: '600' }}>₹{currentData.commission}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={{ color: colors.textSecondary }}>Total Trips</Text>
            <Text style={{ color: colors.text, fontWeight: '600' }}>{currentData.trips}</Text>
          </View>
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: colors.text, fontWeight: '600' }}>Your Earnings</Text>
            <Text style={{ color: '#10B981', fontWeight: '700' }}>₹{currentData.net}</Text>
          </View>
        </View>

        {/* Payment History */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Payment History</Text>
          {paymentHistory.map((payment) => (
            <View key={payment.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>{payment.type}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{payment.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>₹{payment.amount}</Text>
                <View style={{
                  backgroundColor: payment.status === 'Paid' ? '#D1FAE5' : '#FEF3C7',
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  borderRadius: 6,
                  marginTop: 2
                }}>
                  <Text style={{
                    color: payment.status === 'Paid' ? '#065F46' : '#92400E',
                    fontSize: 10,
                    fontWeight: '600'
                  }}>{payment.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Pending Payments */}
        <View style={{ backgroundColor: colors.card, borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Pending Payments</Text>
          {pendingPayments.map((payment) => (
            <View key={payment.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>₹{payment.amount}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Due: {payment.dueDate}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ color: '#F59E0B', fontSize: 12, fontWeight: '600' }}>{payment.reason}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}