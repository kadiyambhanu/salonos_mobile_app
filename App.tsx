import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {DashboardScreen} from './src/screens';

function App() {
  return (
    <SafeAreaProvider>
      <DashboardScreen />
    </SafeAreaProvider>
  );
}

export default App;
