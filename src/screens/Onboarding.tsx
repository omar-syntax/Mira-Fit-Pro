import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import OnboardingSlide from '../components/OnboardingSlide';
import { ONBOARDING_SLIDES, THEME } from '../constants/onboarding';

const { width } = Dimensions.get('window');

function Dot({ index, scrollX }: { index: number; scrollX: Animated.Value }) {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
  const dotWidth = scrollX.interpolate({
    inputRange,
    outputRange: [6, 20, 6],
    extrapolate: 'clamp',
  });
  const opacity = scrollX.interpolate({
    inputRange,
    outputRange: [0.4, 1, 0.4],
    extrapolate: 'clamp',
  });
  return (
      <Animated.View
      style={[
        styles.dot,
        { width: dotWidth, opacity, backgroundColor: '#7C9A92' },
      ]}
    />
  );
}

const Onboarding: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === ONBOARDING_SLIDES.length - 1;

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false },
  );

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(i);
  };

  const goNext = () => {
    if (isLast) {
      onDone?.();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  const skipToEnd = () => {
    listRef.current?.scrollToIndex({
      index: ONBOARDING_SLIDES.length - 1,
      animated: true,
    });
  };

  const renderItem = ({ item }: any) => (
    <View style={{ width }}>
      <OnboardingSlide title={item.title} subtitle={item.subtitle} image={item.image} />
    </View>
  );

  const keyExtractor = useMemo(() => (s: any) => s.key, []);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onMomentumScrollEnd={onMomentumEnd}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {ONBOARDING_SLIDES.map((_, i) => (
            <Dot key={i} index={i} scrollX={scrollX} />
          ))}
        </View>
        <View style={styles.actions}>
          {!isLast && (
            <Pressable accessibilityRole="button" onPress={skipToEnd}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          )}
          <Pressable
            accessibilityRole="button"
            style={[styles.cta, isLast && styles.ctaFull]}
            onPress={goNext}>
            <Text style={styles.ctaText}>{isLast ? 'Get Started' : 'Next'}</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    // Match overlay horizontal padding so CTA width matches text box on last page
    paddingHorizontal: 24,
    paddingBottom: 20,
    gap: 14,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: 16,
    opacity: 0.9,
    fontWeight: '400',
  },
  cta: {
    backgroundColor: '#7C9A92',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  ctaFull: {
    alignSelf: 'stretch',
  },
  ctaText: {
    color: THEME.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Onboarding;


