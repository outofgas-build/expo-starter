import { Animated, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Fonts } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCallback, useState } from 'react';
import { useTheme } from '@/hooks/use-theme';
import { Text } from '@/components/ui/text';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/button';
import ScrollView = Animated.ScrollView;
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Icon } from '@/components/ui/icon';
import { ChevronsUpDown } from 'lucide-react-native';

export default function ExploreScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, position: 'relative' }}>
      <ScrollView
        className={'pb-10 px-6 gap-4'}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View className="gap-4">
          <Text
            variant={'h1'}
            style={{
              fontFamily: Fonts.rounded,
            }}
          >
            Module
          </Text>
          <Text>This app includes example code to help you get started.</Text>

          <Button onPress={() => router.push('/test/1002')}>
            <Text>Open Test Page</Text>
          </Button>
          <Button variant="outline" onPress={() => router.push('/fiatlist')}>
            <Text>Open Fiatlist Demo</Text>
          </Button>
        </View>

        <Accordion type="single" collapsible className="w-full max-w-lg" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <Text>Product Information</Text>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <Text>
                Our flagship product combines cutting-edge technology with sleek design. Built with premium materials,
                it offers unparalleled performance and reliability.
              </Text>
              <Text>
                Key features include advanced processing capabilities, and an intuitive user interface designed for both
                beginners and experts.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              <Text>Shipping Details</Text>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <Text>
                We offer worldwide shipping through trusted courier partners. Standard delivery takes 3-5 business days,
                while express shipping ensures delivery within 1-2 business days.
              </Text>
              <Text>
                All orders are carefully packaged and fully insured. Track your shipment in real-time through our
                dedicated tracking portal.
              </Text>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              <Text>Return Policy</Text>
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <Text>
                We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
                satisfied, simply return the item in its original condition.
              </Text>
              <Text>
                Our hassle-free return process includes free return shipping and full refunds processed within 48 hours
                of receiving the returned item.
              </Text>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Collapsible className="flex w-full gap-2 mt-8">
          <CollapsibleTrigger asChild>
            <Pressable className="flex flex-row items-center justify-between gap-4">
              <Text className="text-foreground text-sm font-semibold">@peduarte starred 3 repositories</Text>
              <Button variant="ghost" size="icon" className="size-8">
                <Icon as={ChevronsUpDown} className="text-foreground" />
                <Text className="sr-only">Toggle</Text>
              </Button>
            </Pressable>
          </CollapsibleTrigger>
          <CollapsibleContent className="gap-2">
            <View className="border-border rounded-md border px-4 py-2">
              <Text className="text-foreground text-sm">@radix-ui/react</Text>
            </View>
            <View className="border-border rounded-md border px-4 py-2">
              <Text className="text-foreground text-sm">@stitches/core</Text>
            </View>
          </CollapsibleContent>
        </Collapsible>
      </ScrollView>
    </SafeAreaView>
  );
}
