// App.js
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ToastManager from 'toastify-react-native';

import { RecipeProvider } from './data/recipeStore';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import RecipeListScreen from './screens/RecipeListScreen';
import RecipeFormScreen from './screens/RecipeFormScreen';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [formMode, setFormMode] = useState('add');
  const [currentRecipe, setCurrentRecipe] = useState(null);

  const goLogin = () => setScreen('login');
  const goSignup = () => setScreen('signup');
  const goList  = () => setScreen('list');
  const goAdd   = () => { setFormMode('add'); setCurrentRecipe(null); setScreen('form'); };
  const goEdit  = (recipe) => { setFormMode('edit'); setCurrentRecipe(recipe); setScreen('form'); };

  return (
    <SafeAreaProvider>
      <RecipeProvider>
        {/* toast doit etre non-blocking */}
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          <ToastManager position="bottom" />
        </View>

        {screen === 'login'  && <LoginScreen  goSignup={goSignup} goList={goList} />}
        {screen === 'signup' && <SignupScreen goList={goList} />}
        {screen === 'list'   && (
          <RecipeListScreen
            goAdd={goAdd}
            goEdit={goEdit}
            onLogout={goLogin}
          />
        )}
        {screen === 'form'   && (
          <RecipeFormScreen
            mode={formMode}
            initialRecipe={currentRecipe}
            onBackToList={goList}
          />
        )}
      </RecipeProvider>
    </SafeAreaProvider>
  );
}
