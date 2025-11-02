/**
 * MiraFitPro App
 * UI Only - Onboarding, Welcome, Login, Sign Up screens
 * @format
 */

import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Onboarding from './src/screens/Onboarding';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';

type Screen = 'onboarding' | 'welcome' | 'login' | 'signup';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');

  const handleOnboardingComplete = () => {
    setCurrentScreen('welcome');
  };

  const handleWelcomeLoginPress = () => {
    setCurrentScreen('login');
  };

  const handleWelcomeSignUpPress = () => {
    setCurrentScreen('signup');
  };

  const handleLoginSignUpPress = () => {
    setCurrentScreen('signup');
  };

  const handleSignUpSignInPress = () => {
    setCurrentScreen('login');
  };

  const handleBackPress = () => {
    if (currentScreen === 'login' || currentScreen === 'signup') {
      setCurrentScreen('welcome');
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <Onboarding onDone={handleOnboardingComplete} />;
      case 'welcome':
        return (
          <WelcomeScreen
            onLoginPress={handleWelcomeLoginPress}
            onSignUpPress={handleWelcomeSignUpPress}
          />
        );
      case 'login':
        return (
          <LoginScreen
            onSignUpPress={handleLoginSignUpPress}
            onBackPress={handleBackPress}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onSignInPress={handleSignUpSignInPress}
            onBackPress={handleBackPress}
          />
        );
      default:
        return <Onboarding onDone={handleOnboardingComplete} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" translucent={false} />
      {renderScreen()}
    </SafeAreaProvider>
  );
}

export default App;
