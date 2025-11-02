import React from 'react';
import { ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../theme/colors';

type Props = {
  title: string;
  subtitle: string;
  image?: ImageSourcePropType;
};

const OnboardingSlide: React.FC<Props> = ({ title, subtitle, image }) => {
  const content = (
    <View style={[
      styles.overlay,
      image ? undefined : { backgroundColor: 'transparent' },
    ]}>
      <View style={styles.textContainer}>
        <Text accessibilityRole="header" style={[styles.title, image ? undefined : { color: Colors.textPrimary }]}>
          {title}
        </Text>
        <Text style={[styles.subtitle, image ? undefined : { color: Colors.textSecondary }]}>{subtitle}</Text>
      </View>
    </View>
  );

  if (image) {
    return (
      <ImageBackground
        source={image}
        style={styles.container}
        imageStyle={styles.image}
        resizeMode="cover">
        {content}
      </ImageBackground>
    );
  }

  return <View style={[styles.container, { backgroundColor: Colors.background }]}>{content}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  image: {
    transform: [{ scale: 1.02 }],
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(36,50,53,0.45)', // brandDark with alpha
    paddingHorizontal: 24,
    // Extra bottom padding so text never overlaps footer (dots + buttons)
    paddingBottom: 140,
    justifyContent: 'flex-end',
  },
  textContainer: {
    backgroundColor: 'rgba(36,50,53,0.3)',
    padding: 20,
    borderRadius: 16,
    marginBottom: 8,
  },
  title: {
    color: Colors.textOnImage,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    color: Colors.textOnImage,
    fontSize: 16,
    lineHeight: 22,
    opacity: 0.95,
  },
});

export default OnboardingSlide;


