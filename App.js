import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ToastManager from 'toastify-react-native';

import { RecipeProvider } from './data/recipeStore';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import RecipeFormScreen from './screens/RecipeFormScreen';
import RecipesScreen from './screens/RecipesScreen';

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
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          <ToastManager position="bottom" />
        </View>

        {screen === 'login'  && <LoginScreen  goSignup={goSignup} goList={goList} />}
        {screen === 'signup' && <SignupScreen goList={goList} />}

        {screen === 'list'   && (
          <RecipesScreen
            onOpenAdd={goAdd}
            onOpenDetail={goEdit}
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
