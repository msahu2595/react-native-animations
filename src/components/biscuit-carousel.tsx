import { Image } from 'expo-image';
import { useEffect, useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

const PHOTOS = [
  {
    id: 'reading',
    color: '#315c63',
    image:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85',
    shape: { borderRadius: 34, borderCurve: 'continuous' as const },
  },
  {
    id: 'garden',
    color: '#d8b735',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&q=85',
    shape: { borderRadius: 23, borderCurve: 'continuous' as const },
  },
  {
    id: 'mountain',
    color: '#858585',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85',
    shape: {
      borderTopLeftRadius: 68,
      borderTopRightRadius: 38,
      borderBottomRightRadius: 66,
      borderBottomLeftRadius: 32,
      borderCurve: 'continuous' as const,
    },
  },
  {
    id: 'lake',
    color: '#a71342',
    image:
      'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=700&q=85',
    shape: { borderRadius: 999 },
  },
  {
    id: 'shore',
    color: '#477b59',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=85',
    shape: {
      borderTopLeftRadius: 26,
      borderTopRightRadius: 58,
      borderBottomRightRadius: 26,
      borderBottomLeftRadius: 58,
      borderCurve: 'continuous' as const,
    },
  },
  {
    id: 'camera',
    color: '#655343',
    image:
      'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=700&q=85',
    shape: { borderRadius: 999 },
  },
] as const;

const ITEM_WIDTH = 146;
const LOOP_COPY_COUNT = 5;
const MIDDLE_COPY_START = PHOTOS.length * 2;
const INITIAL_INDEX = MIDDLE_COPY_START + 2;
const NEXT_COPY_START = MIDDLE_COPY_START + PHOTOS.length;
const LOOP_DATA = Array.from({ length: LOOP_COPY_COUNT }, (_, copyIndex) =>
  PHOTOS.map((photo) => ({ ...photo, key: `${copyIndex}-${photo.id}` })),
).flat();

type CarouselCardProps = {
  index: number;
  scrollX: SharedValue<number>;
  photo: (typeof LOOP_DATA)[number];
};

function CarouselCard({ index, photo, scrollX }: CarouselCardProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * ITEM_WIDTH, index * ITEM_WIDTH, (index + 1) * ITEM_WIDTH];

    return {
      transform: [
        {
          translateY: interpolate(
            scrollX.value,
            input,
            [10, 0, 10],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            scrollX.value,
            input,
            [0.91, 1, 0.91],
            Extrapolation.CLAMP,
          ),
        },
        {
          rotate: `${interpolate(
            scrollX.value,
            input,
            [-5.5, 0, 5.5],
            Extrapolation.CLAMP,
          )}deg`,
        },
      ],
    };
  });

  return (
    <View style={styles.itemSlot}>
      <Animated.View style={[styles.card, { backgroundColor: photo.color }, animatedStyle]}>
        <View style={[styles.imageMask, photo.shape]}>
          <Image
            source={{ uri: photo.image }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={180}
          />
        </View>
      </Animated.View>
    </View>
  );
}

export function BiscuitCarousel() {
  const { width } = useWindowDimensions();
  const initialOffset = ITEM_WIDTH * INITIAL_INDEX;
  const scrollX = useSharedValue(initialOffset);
  const listRef = useRef<Animated.FlatList<(typeof LOOP_DATA)[number]>>(null);
  const currentIndex = useRef(INITIAL_INDEX);
  const isDragging = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sideInset = Math.max(0, (width - ITEM_WIDTH) / 2);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      listRef.current?.scrollToOffset({ offset: initialOffset, animated: false });
    });

    const interval = setInterval(() => {
      if (isDragging.current) return;

      const nextIndex = currentIndex.current + 1;
      currentIndex.current = nextIndex;
      listRef.current?.scrollToOffset({ offset: nextIndex * ITEM_WIDTH, animated: true });

      if (nextIndex === NEXT_COPY_START) {
        resetTimer.current = setTimeout(() => {
          currentIndex.current = MIDDLE_COPY_START;
          listRef.current?.scrollToOffset({
            offset: MIDDLE_COPY_START * ITEM_WIDTH,
            animated: false,
          });
        }, 520);
      }
    }, 1900);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, [initialOffset, width]);

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const snappedIndex = Math.round(event.nativeEvent.contentOffset.x / ITEM_WIDTH);
    let normalizedIndex = snappedIndex;

    if (snappedIndex < PHOTOS.length) {
      normalizedIndex += MIDDLE_COPY_START;
    } else if (snappedIndex >= LOOP_DATA.length - PHOTOS.length) {
      normalizedIndex -= MIDDLE_COPY_START;
    }

    currentIndex.current = normalizedIndex;
    isDragging.current = false;

    if (normalizedIndex !== snappedIndex) {
      requestAnimationFrame(() => {
        listRef.current?.scrollToOffset({
          offset: normalizedIndex * ITEM_WIDTH,
          animated: false,
        });
      });
    }
  };

  return (
    <Animated.FlatList
      ref={listRef}
      data={LOOP_DATA}
      horizontal
      keyExtractor={(item) => item.key}
      renderItem={({ item, index }) => (
        <CarouselCard index={index} photo={item} scrollX={scrollX} />
      )}
      contentContainerStyle={{ paddingHorizontal: sideInset }}
      decelerationRate="fast"
      disableIntervalMomentum
      showsHorizontalScrollIndicator={false}
      snapToAlignment="start"
      snapToInterval={ITEM_WIDTH}
      onScroll={onScroll}
      onScrollBeginDrag={() => {
        isDragging.current = true;
        if (resetTimer.current) clearTimeout(resetTimer.current);
      }}
      onMomentumScrollEnd={handleMomentumEnd}
      scrollEventThrottle={16}
      contentOffset={{ x: initialOffset, y: 0 }}
      getItemLayout={(_, index) => ({
        length: ITEM_WIDTH,
        offset: ITEM_WIDTH * index,
        index,
      })}
      style={styles.list}
      accessibilityLabel="Photo carousel"
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
  },
  itemSlot: {
    width: ITEM_WIDTH,
    height: 196,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 158,
    height: 176,
    padding: 13,
    borderRadius: 25,
    borderCurve: 'continuous',
  },
  imageMask: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#151515',
  },
});
