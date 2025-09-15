import React, { useState } from 'react';
import { View } from '@vkontakte/vkui';
import Home from './panels/Home';
import Pc from './panels/Pc';
import Health from './panels/Health';
import Art from './panels/Art';
import Finance from './panels/Finance';
import Law from './panels/Law';
import Psychology from './panels/Psychology';
import Local from './panels/Local';

const App = () => {
  const [activePanel, setActivePanel] = useState('home');

  const go = (panel) => {
    setActivePanel(panel);
  };

  return (
    <View activePanel={activePanel}>
      <Home id="home" go={go} />
      <Pc id="pc" go={go} />
      <Health id="health" go={go} />
      <Art id="art" go={go} />
      <Finance id="finance" go={go} />
      <Law id="law" go={go} />
      <Psychology id="psychology" go={go} />
      <Local id="local" go={go} />
    </View>
  );
};

export default App;
