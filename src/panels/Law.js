import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Law = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Юридическая грамотность</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Знание своих прав, обязанностей, социальных гарантий и алгоритм действий в спорных ситуациях.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Law;
