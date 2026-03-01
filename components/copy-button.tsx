import { Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { CircleCheck, Copy } from 'lucide-react-native';
import React, { useState } from 'react';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '@/hooks/use-theme';

export const CopyButton = ({ text, title, size = 24 }: { text: string; title?: string; size: number }) => {
  const { colors } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    await Clipboard.setStringAsync(text);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  return (
    <Pressable onPress={handleCopy} className={'active:scale-90 transition-transform flex-row items-center gap-2'}>
      <Text className={'text-foreground'}>{title}</Text>
      {copied ? <CircleCheck size={size} color="hsla(91,37%,48%,1)" /> : <Copy size={size} color={colors.foreground} />}
    </Pressable>
  );
};
