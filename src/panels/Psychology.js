import React from 'react';
import { Panel, PanelHeader, Group, Header, Div, Button } from '@vkontakte/vkui';

const Psychology = ({ id, go }) => (
  <Panel id={id}>
    <PanelHeader>Психология</PanelHeader>
    <Group header={<Header mode="secondary">Введение</Header>}>
      <Div>Как сохранять позитивное мышление, управлять стрессом и улучшать эмоциональное состояние.</Div>
    </Group>
    <Div>
      <Button mode="secondary" size="m" onClick={() => go('home')}>Назад</Button>
    </Div>
  </Panel>
);

export default Psychology;
