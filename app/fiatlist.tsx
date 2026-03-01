import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/use-theme';
import { Text } from '@/components/ui/text';
import { Spinner } from '@/components/ui/spinner';

type DemoItem = {
  id: string;
  title: string;
  amount: string;
  status: string;
};

const PAGE_SIZE = 6;

export default function FiatlistScreen() {
  const { colors } = useTheme();
  const allData = useMemo<DemoItem[]>(
    () => [
      { id: 'usd-01', title: 'USD Wallet', amount: '$1,280.44', status: 'Active' },
      { id: 'eur-02', title: 'EUR Vault', amount: 'EUR 920.10', status: 'Pending' },
      { id: 'jpy-03', title: 'JPY Reserve', amount: 'JPY 120,000', status: 'Settled' },
      { id: 'gbp-04', title: 'GBP Account', amount: 'GBP 640.88', status: 'Review' },
      { id: 'sgd-05', title: 'SGD Balance', amount: 'SGD 302.71', status: 'Active' },
      { id: 'cad-06', title: 'CAD Cash', amount: 'CAD 1,004.55', status: 'Queued' },
      { id: 'aud-07', title: 'AUD Treasury', amount: 'AUD 710.91', status: 'Active' },
      { id: 'hkd-08', title: 'HKD Float', amount: 'HKD 8,240.00', status: 'Settled' },
      { id: 'chf-09', title: 'CHF Pocket', amount: 'CHF 455.22', status: 'Review' },
      { id: 'nzd-10', title: 'NZD Reserve', amount: 'NZD 219.30', status: 'Queued' },
      { id: 'mxn-11', title: 'MXN Wallet', amount: 'MXN 12,844.10', status: 'Pending' },
      { id: 'sek-12', title: 'SEK Balance', amount: 'SEK 6,130.55', status: 'Active' },
      { id: 'nok-13', title: 'NOK Balance', amount: 'NOK 4,908.75', status: 'Active' },
      { id: 'zar-14', title: 'ZAR Float', amount: 'ZAR 15,200.00', status: 'Review' },
      { id: 'brl-15', title: 'BRL Account', amount: 'BRL 3,455.90', status: 'Settled' },
      { id: 'inr-16', title: 'INR Cash', amount: 'INR 88,400.00', status: 'Pending' },
      { id: 'aed-17', title: 'AED Reserve', amount: 'AED 2,710.33', status: 'Active' },
      { id: 'try-18', title: 'TRY Float', amount: 'TRY 18,540.02', status: 'Queued' },
      { id: 'pln-19', title: 'PLN Cash', amount: 'PLN 1,932.18', status: 'Review' },
      { id: 'dkk-20', title: 'DKK Account', amount: 'DKK 5,460.90', status: 'Settled' },
      { id: 'krw-21', title: 'KRW Wallet', amount: 'KRW 2,140,000', status: 'Pending' },
      { id: 'thb-22', title: 'THB Vault', amount: 'THB 24,880.61', status: 'Active' },
      { id: 'idr-23', title: 'IDR Balance', amount: 'IDR 48,200,000', status: 'Review' },
      { id: 'php-24', title: 'PHP Reserve', amount: 'PHP 16,455.40', status: 'Queued' },
    ],
    [],
  );
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [data, setData] = useState<DemoItem[]>([]);
  const [page, setPage] = useState(1);
  const loadMoreTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasMore = data.length < allData.length;

  useEffect(() => {
    initialTimerRef.current = setTimeout(() => {
      setData(allData.slice(0, PAGE_SIZE));
      setPage(1);
      setLoading(false);
    }, 1200);

    return () => {
      if (initialTimerRef.current) {
        clearTimeout(initialTimerRef.current);
      }

      if (loadMoreTimerRef.current) {
        clearTimeout(loadMoreTimerRef.current);
      }
    };
  }, [allData]);

  const handleLoadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore) {
      return;
    }

    setLoadingMore(true);
    loadMoreTimerRef.current = setTimeout(() => {
      const nextPage = page + 1;
      setData(allData.slice(0, nextPage * PAGE_SIZE));
      setPage(nextPage);
      setLoadingMore(false);
    }, 900);
  }, [allData, hasMore, loading, loadingMore, page]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={data}
        contentContainerStyle={{ padding: 24, gap: 12 }}
        keyExtractor={(item) => item.id}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.35}
        ListHeaderComponent={
          <View style={{ gap: 8, marginBottom: 8 }}>
            <Text variant="h2">Fiatlist Demo</Text>
            <Text className="text-muted-foreground">
              A simple FlatList demo page with delayed loading and paginated fetch simulation for infinite scroll demos.
            </Text>
            {loading && (
              <View className="flex-row items-center gap-2 pt-2">
                <Spinner color={colors.primary} />
                <Text className="text-muted-foreground text-sm">Fetching fiatlist demo data...</Text>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={
          loading ? null : (
            <View className="bg-card border-border rounded-2xl border px-4 py-6">
              <Text className="text-center text-muted-foreground">No data available.</Text>
            </View>
          )
        }
        ListFooterComponent={
          loadingMore ? (
            <View className="flex-row items-center justify-center gap-2 py-4">
              <Spinner color={colors.primary} />
              <Text className="text-muted-foreground text-sm">Loading next page...</Text>
            </View>
          ) : !loading && hasMore ? (
            <View className="py-4">
              <Text className="text-center text-muted-foreground text-sm">Scroll down to load more demo rows.</Text>
            </View>
          ) : !loading ? (
            <View className="py-4">
              <Text className="text-center text-muted-foreground text-sm">End of demo list.</Text>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <View className="bg-card border-border rounded-2xl border px-4 py-4">
            <View className="flex-row items-start justify-between gap-3">
              <View className="flex-1 gap-1">
                <Text className="font-semibold">{item.title}</Text>
                <Text className="text-muted-foreground text-sm">{item.id}</Text>
              </View>
              <View className="items-end gap-1">
                <Text className="font-semibold">{item.amount}</Text>
                <Text className="text-primary text-sm">{item.status}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
