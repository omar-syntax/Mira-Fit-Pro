import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type LoginScreenProps = {
  onSignUpPress?: () => void;
  onBackPress?: () => void;
};

const LoginScreen: React.FC<LoginScreenProps> = ({
  onSignUpPress,
  onBackPress,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // UI only - no authentication logic
    console.log('Login button pressed:', { email, password });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ImageBackground
          source={require('../../assets/images/signing-page.jpg')}
          style={styles.background}
          imageStyle={styles.backgroundImage}
          resizeMode="cover">
          <View style={styles.content}>
            {/* Back Button */}
            {onBackPress && (
              <Pressable style={styles.backButton} onPress={onBackPress}>
                <Text style={styles.backButtonText}>←</Text>
              </Pressable>
            )}
            {/* Logo */}
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            {/* Title */}
            <Text style={styles.title}>Sign In</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Sign in now to acces your excercises and saved music.
            </Text>

            {/* Input Fields */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <View style={styles.underline} />

              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="rgba(255, 255, 255, 0.6)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
              <View style={styles.underline} />

              <Pressable
                style={styles.forgotPasswordContainer}
                onPress={() => console.log('Forgot password')}>
                <Text style={styles.forgotPassword}>Forgot Password?</Text>
              </Pressable>
            </View>

            {/* Login Button */}
            <Pressable
              style={styles.loginButton}
              accessibilityRole="button"
              onPress={handleLogin}>
              <Text style={styles.loginButtonText}>LOGIN</Text>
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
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
    paddingBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 20,
    opacity: 0.9,
    paddingHorizontal: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 32,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
  underline: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    width: '100%',
    marginBottom: 24,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: -12,
    marginBottom: 12,
  },
  backButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,
    padding: 10,
    marginTop: Platform.OS === 'ios' ? -20 : 0,
    marginLeft: -10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '300',
  },
  forgotPassword: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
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
    fontWeight: '700',
    letterSpacing: 1,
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

export default LoginScreen;

