import React from 'react';
import {
  ImageBackground,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';

type WelcomeScreenProps = {
  onLoginPress?: () => void;
  onSignUpPress?: () => void;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onLoginPress,
  onSignUpPress,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/have-account.jpeg')}
        style={styles.background}
        imageStyle={styles.backgroundImage}
        resizeMode="cover">
        <View style={styles.content}>
          {/* Logo */}
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Welcome Title */}
          <Text style={styles.welcomeTitle}>WELCOME</Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Track your mental and your personal health easily & with detailed
            analytics
          </Text>

          {/* Login Button */}
          <Pressable
            style={styles.loginButton}
            accessibilityRole="button"
            onPress={onLoginPress}>
            <Text style={styles.loginButtonText}>Login With Email</Text>
          </Pressable>

          {/* Sign Up Link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>
              Don't have an account?{' '}
              <Text style={styles.signUpLink} onPress={onSignUpPress}>
                Sign Up
              </Text>
            </Text>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  backgroundImage: {
    opacity: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 22,
    opacity: 0.95,
    paddingHorizontal: 20,
  },
  loginButton: {
    backgroundColor: '#7C9A92',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  signUpContainer: {
    marginTop: 8,
  },
  signUpText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
  },
  signUpLink: {
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default WelcomeScreen;

