import { cn } from '@/lib/utils';
import { ActivityIndicator } from 'react-native';

function Spinner({
  className,
  size = 'small',
  ...props
}: React.ComponentProps<typeof ActivityIndicator>) {
  return <ActivityIndicator className={cn('pointer-events-none', className)} size={size} {...props} />;
}

export { Spinner };
