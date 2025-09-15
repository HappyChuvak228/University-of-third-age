import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Art = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Искусствоведение</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>История мирового искусства: живопись, музыка, архитектура и их влияние на культуру.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Art;
