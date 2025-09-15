import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Health = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Здоровье</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Советы по правильному питанию, физической активности и поддержанию психического здоровья.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Health;
