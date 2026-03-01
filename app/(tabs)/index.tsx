import { Image } from 'expo-image';
import { Alert, Platform, Pressable, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Button } from '@/components/ui/button';
import { modalRefs } from '@/components/modals/registry';
import { withUniwind } from 'uniwind';
import { SlideToConfirm, SlideToConfirmRef } from '@/components/slide-to-confirm';
import { useRef, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import * as Haptics from 'expo-haptics';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/hooks/use-auth';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icon';
import { BadgeCheckIcon } from 'lucide-react-native';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsTrigger, TabsList, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Fonts } from '@/constants/theme';

const StyledImage = withUniwind(Image);

export default function HomeScreen() {
  const { logout } = useAuth();
  const [value, setValue] = useState('feedback');
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const slideToConfirmRef = useRef<SlideToConfirmRef>(null);
  const [state, setState] = useState({
    termsChecked: true,
    toggleChecked: false,
  });

  function toggleCheckedState(key: keyof typeof state) {
    return () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setState((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    };
  }

  function onPress() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setChecked((prev) => !prev);
  }

  function onCheckedChange(checked: boolean) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setChecked(checked);
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <StyledImage
          source={require('@/assets/images/banana.png')}
          className={'absolute bottom-0 left-0'}
          style={{ width: 400, height: 300 }}
        />
      }
    >
      <View className={'px-4 rounded-2xl py-6 bg-background gap-4'}>
        <View className={'flex-row items-center gap-2'}>
          <Text variant={'h1'} style={{ fontFamily: Fonts.rounded }}>
            Welcome!{' '}
          </Text>
          <HelloWave />
        </View>

        <Button
          onPress={() =>
            modalRefs.custom.current?.present({
              snapPoints: ['30%'],
              title: 'Modal tooltip',
              content: <Text>Modal tooltip content</Text>,
            })
          }
        >
          <Text>Modal Tooltip</Text>
        </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">
              <Text>Tooltip</Text>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <Text>Add to library</Text>
          </TooltipContent>
        </Tooltip>

        <View className="flex w-full max-w-sm flex-col gap-6">
          <Tabs value={value} onValueChange={setValue}>
            <TabsList>
              <TabsTrigger value="feedback">
                <Text>Feedback</Text>
              </TabsTrigger>
              <TabsTrigger value="survey">
                <Text>Survey</Text>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feedback">
              <Card>
                <CardHeader>
                  <CardTitle>Feedback</CardTitle>
                  <CardDescription>Share your thoughts with us. Click submit when you’re ready.</CardDescription>
                </CardHeader>
                <CardContent className="gap-6">
                  <View className="gap-3">
                    <Label htmlFor="tabs-demo-name">Name</Label>
                    <Input id="tabs-demo-name" defaultValue="Michael Scott" />
                  </View>
                  <View className="gap-3">
                    <Label htmlFor="tabs-demo-message">Message</Label>
                    <Input id="tabs-demo-message" defaultValue="Where are the turtles?!" />
                  </View>
                </CardContent>
                <CardFooter>
                  <Button className={'rounded-full'}>
                    <Text>Submit feedback</Text>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="survey">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Survey</CardTitle>
                  <CardDescription>Answer a few quick questions to help improve the demo.</CardDescription>
                </CardHeader>
                <CardContent className="gap-6">
                  <View className="gap-3">
                    <Label htmlFor="tabs-demo-job-title">Job Title</Label>
                    <Input id="tabs-demo-job-title" defaultValue="Regional Manager" />
                  </View>
                  <View className="gap-3">
                    <Label htmlFor="tabs-demo-favorite">Favorite feature</Label>
                    <Input id="tabs-demo-favorite" defaultValue="CLI" />
                  </View>
                </CardContent>
                <CardFooter>
                  <Button>
                    <Text>Submit survey</Text>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </View>

        <View className={'gap-3'}>
          <View className={'gap-1'}>
            <Label>Amount</Label>
            <Input placeholder="Enter amount" />
          </View>
          <View className={'gap-1'}>
            <Label>Description</Label>
            <Textarea placeholder="Enter description" />
          </View>
          <View className="flex flex-row items-center gap-3">
            <Checkbox id="terms" checked={state.termsChecked} onCheckedChange={toggleCheckedState('termsChecked')} />
            <Label onPress={Platform.select({ native: toggleCheckedState('termsChecked') })} htmlFor="terms">
              Accept terms and conditions
            </Label>
          </View>
          <View className="flex-row items-center gap-2" id={'switch'}>
            <Switch checked={checked} onCheckedChange={onCheckedChange} id="airplane-mode" nativeID="switch" />
            <Label nativeID="switch" htmlFor="switch" onPress={onPress}>
              Switch
            </Label>
          </View>
        </View>

        <View className="flex flex-row items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <View className="gap-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </View>
        </View>

        <View className="flex flex-col items-center gap-2">
          <View className="flex w-full flex-row flex-wrap gap-2">
            <Badge>
              <Text>Badge</Text>
            </Badge>
            <Badge variant="secondary">
              <Text>Secondary</Text>
            </Badge>
            <Badge variant="destructive">
              <Text>Destructive</Text>
            </Badge>
            <Badge variant="outline">
              <Text>Outline</Text>
            </Badge>
          </View>
          <View className="flex w-full flex-row flex-wrap gap-2">
            <Badge variant="secondary" className="bg-blue-500 dark:bg-blue-600">
              <Icon as={BadgeCheckIcon} className="text-white" />
              <Text className="text-white">Verified</Text>
            </Badge>
            <Badge className="min-w-5 rounded-full px-1">
              <Text>8</Text>
            </Badge>
            <Badge className="min-w-5 rounded-full px-1" variant="destructive">
              <Text>99</Text>
            </Badge>
            <Badge className="min-w-5 rounded-full px-1" variant="outline">
              <Text>20+</Text>
            </Badge>
          </View>
        </View>
        <View>
          <View className={'flex-row items-end gap-2'}>
            <Text variant={'h1'}>H1</Text>
            <Text variant={'h2'}>H2</Text>
            <Text variant={'h3'}>H3</Text>
            <Text variant={'h4'}>H4</Text>
            <Text variant={'large'}>Large</Text>
            <Text variant={'small'}>Small</Text>
          </View>
          <View className={'flex-row items-end gap-2'}>
            <Text variant={'lead'}>lead</Text>
            <Text variant={'muted'}>Muted</Text>
            <Text variant={'code'}>Code</Text>
            <Text variant={'blockquote'}>Blockquote</Text>
          </View>
        </View>
        <Progress value={50} indicatorClassName={'bg-primary'} />
        <Button
          size={'lg'}
          variant={'link'}
          onPress={() => modalRefs.loading.current?.present({ showClose: true, title: 'Loading' })}
        >
          <Text>Link</Text>
        </Button>
        <Button
          size={'lg'}
          variant={'ghost'}
          onPress={() => modalRefs.loading.current?.present({ showClose: true, title: 'Loading' })}
        >
          <Text>Ghost</Text>
        </Button>
        <Button size={'lg'} onPress={() => modalRefs.account.current?.present({ version: 1 })}>
          <Text>Open Account Modal</Text>
        </Button>
        <Button size={'lg'} variant={'destructive'} onPress={() => modalRefs.account.current?.present({ version: 1 })}>
          <Text>Destructive</Text>
        </Button>
        <Button size={'lg'} variant={'secondary'} onPress={() => modalRefs.account.current?.present({ version: 1 })}>
          <Text>Secondary</Text>
        </Button>
        <Button
          size={'lg'}
          variant={'outline'}
          onPress={() => modalRefs.loading.current?.present({ showClose: true, title: 'Loading' })}
        >
          <Text>Outline</Text>
        </Button>

        <View className="w-full mt-auto">
          <SlideToConfirm
            ref={slideToConfirmRef}
            text={'Slide to confirm'}
            loading={loading}
            className="w-full"
            onConfirm={() => {
              Alert.alert('Confirm');
              setLoading(true);
            }}
          />
        </View>
        <Button
          size={'lg'}
          onPress={() => {
            slideToConfirmRef.current?.reset();
            setLoading(false);
          }}
        >
          <Text>Reset</Text>
        </Button>
        <Button size={'lg'} onPress={logout}>
          <Text>Logout</Text>
        </Button>
      </View>
    </ParallaxScrollView>
  );
}
