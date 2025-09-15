import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Local = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Краеведение</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Знакомство с историей, культурой и традициями родного края.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Local;
